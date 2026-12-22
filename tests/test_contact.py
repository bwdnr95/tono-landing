"""Contact tests run with isolated sinks. No real alerts are sent."""
import os
import sys
import tempfile
from pathlib import Path
import unittest
from unittest.mock import AsyncMock, Mock, patch

from fastapi.testclient import TestClient
from api import index as handler

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "backend"))
from app.api import contact as local
from app.main import app as local_app


class Consultation(unittest.TestCase):
    def test_short_and_legacy_form(self):
        for endpoint, app in ((handler, handler.app), (local, local_app)):
            with self.subTest(endpoint=endpoint.__name__), tempfile.TemporaryDirectory() as directory, \
                 patch.dict(os.environ, {"CONTACT_NOTIFICATION_REQUIRED": "true", "VERCEL_ENV": "test"}), \
                 patch.object(local, "CONTACT_DIR", directory), \
                 patch.object(endpoint, "send_slack_notification", AsyncMock(return_value=True)) as slack, \
                 patch.object(endpoint, "send_confirmation_email", AsyncMock(return_value=False)), \
                 patch.object(endpoint, "append_to_sheet", AsyncMock()) as sheets, TestClient(app) as client:
                for bad in ({}, {"email": "missing"}, {"phone": "02"}, {"phone": "   "},
                            {"email": "a@example.com,other@example.com"}):
                    self.assertEqual(client.post("/api/contact", json=bad).status_code, 422)
                slack.assert_not_called()
                sheets.assert_not_called()
                for form in [
                    {"phone": "010-0000-0000", "service": "예약대행 · 대행 비용과 업무 범위"},
                    {"email": "review@example.com"},
                    {"name": "테스트", "email": "review@example.com", "phone": "01000000000",
                     "service": "위탁운영", "location": "제주", "propertyType": "독채", "rooms": "1"},
                ]:
                    response = client.post("/api/contact", json=form)
                    self.assertTrue(response.json()["success"])
                    self.assertEqual(sheets.await_args.args[0].service, form.get("service", ""))
                slack.return_value = False
                self.assertEqual(client.post("/api/contact", json=form).status_code, 503)

    def test_accepted_channel_uses_only_known_categories(self):
        with patch.dict(os.environ, {"VERCEL_ENV": "test", "CONTACT_NOTIFICATION_REQUIRED": "true"}), \
             patch.object(handler, "send_slack_notification", AsyncMock(return_value=True)) as slack, \
             patch.object(handler, "send_confirmation_email", AsyncMock(return_value=False)), \
             patch.object(handler, "append_to_sheet", AsyncMock()), patch.object(handler, "print", create=True) as output:
            client = TestClient(handler.app)
            form = {"email": "qa@example.com", "service": "예약대행 · 세부 문의", "message": "비공개"}
            for route in ("/api/contact", "/"):
                response = client.post(route, json=form, headers={"X-Tono-Source": "chatgpt"})
                self.assertEqual(response.status_code, 200)
                output.assert_called_once_with('{"event": "consultation_accepted", "channel": "chatgpt", "service": "book"}')
                output.reset_mock()
            for channel in ("naver", "naver_blog", "naver_place", "kakao", "bing", "daangn"):
                response = client.post("/", json={**form, "service": "위탁운영 · 기존 청소팀과 위탁운영"},
                                       headers={"X-Tono-Source": channel})
                self.assertEqual(response.status_code, 200)
                output.assert_called_once_with(
                    '{"event": "consultation_accepted", "channel": "' + channel + '", "service": "manage"}'
                )
                output.reset_mock()
            client.post("/", json={**form, "service": "개인정보"}, headers={"X-Tono-Source": "qa@example.com"})
            output.assert_called_once_with('{"event": "consultation_accepted", "channel": "unknown", "service": "unknown"}')
            output.reset_mock()
            slack.return_value = False
            self.assertEqual(client.post("/", json=form).status_code, 503)
            output.assert_not_called()

    def test_preview_block(self):
        with patch.dict(os.environ, {"VERCEL_ENV": "preview"}), \
             patch.object(handler, "send_slack_notification", AsyncMock()) as slack, \
             patch.object(handler, "send_confirmation_email", AsyncMock()) as email, \
             patch.object(handler, "append_to_sheet", AsyncMock()) as sheets:
            client = TestClient(handler.app)
            for url in ("/", "/api/contact"):
                self.assertEqual(client.post(url, json={"email": "qa@example.com"}).status_code, 403)
            for sink in (slack, email, sheets):
                sink.assert_not_called()


class Notification(unittest.IsolatedAsyncioTestCase):
    async def test_correct_recipients(self):
        from app.services import email
        for module in (handler, email):
            for data, count in (({"phone": "01000000000"}, 1), ({"email": "test@example.com"}, 2)):
                service = Mock()
                with patch.object(module, "_get_gmail_service", return_value=service):
                    req = module.ContactRequest(**data, message="문의 <확인>")
                    self.assertNotIn("<확인>", module._build_admin_html(req.html_copy()))
                    self.assertTrue(await module.send_confirmation_email(req))
                    self.assertEqual(service.users().messages().send.call_count, count)
