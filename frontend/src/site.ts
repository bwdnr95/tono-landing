export const origin = 'https://www.tono-operation.com'
export const officialProfiles = {
  blog: 'https://blog.naver.com/tono-operation',
  instagram: 'https://www.instagram.com/tono_operation/',
  daangn: 'https://www.daangn.com/kr/local-profile/%ED%86%A0%EB%85%B8-%EC%98%A4%ED%8D%BC%EB%A0%88%EC%9D%B4%EC%85%98-tono-operation-zrt6dmhfse5x/',
  place: 'https://map.naver.com/p/entry/place/2040180120',
  googleMaps: 'https://www.google.com/maps/place/TONO+OPERATION+(%ED%86%A0%EB%85%B8%EC%98%A4%ED%8D%BC%EB%A0%88%EC%9D%B4%EC%85%98)/data=!4m2!3m1!1s0x0:0x20cfaa37abdf3b38',
} as const
export const foundingStory =
  '토노를 세우기 전, 창업 멤버들은 제주 호텔에서 7년간 함께 일하며 1,000객실 이상의 운영을 직접 설계하고 실행했습니다.'
export const paths = {
  home: '/',
  service: '/service',
  manage: '/service/management',
  tech: '/service/software',
  book: '/service/reservation',
  renew: '/service/rebranding',
  portfolio: '/portfolio',
  jeju: '/portfolio/jeju-house',
  about: '/about',
  contact: '/contact',
} as const
export type Page = keyof typeof paths
export const pages = {
  home: {
    title: '토노오퍼레이션 | 제주·부산 숙소 위탁운영과 숙소 운영 프로그램 TONO',
    description:
      '토노오퍼레이션은 제주·부산을 중심으로 숙박 자산을 운영하고 숙소 운영 프로그램 TONO를 직접 개발합니다. 전체 위탁운영은 365일 24시간 현장 대응까지 책임집니다. 예약대행과 리브랜딩, 프로그램 단독 도입도 상담합니다.',
    nav: '홈',
    talk: '상담 문의',
  },
  service: {
    title: '숙소 위탁운영·예약대행·리브랜딩과 TONO 비교 | 토노오퍼레이션',
    description:
      '어떤 일을 맡기고 우리 팀에 어떤 일을 남길지 네 가지 서비스의 담당 범위와 견적 기준을 비교합니다.',
    nav: '서비스 비교',
    talk: '상담 문의',
  },
  manage: {
    title: '호텔·펜션 위탁운영 | 제주·부산 중심, 전국 상담 · 토노오퍼레이션',
    description:
      '토노오퍼레이션은 제주·부산을 중심으로 호텔·리조트, 독채·펜션과 생활숙박시설을 위탁운영합니다. 전체 위탁운영은 365일 24시간 현장 대응까지 직접 책임집니다. 자체 개발한 TONO로 업무를 자동화하고 인건비와 영업이익을 관리합니다.',
    nav: '위탁운영',
    talk: '위탁 상담',
  },
  tech: {
    title: '숙소 운영 프로그램 TONO (구 TONIFY) | 토노오퍼레이션',
    description:
      '숙소를 위탁하지 않아도 전국에서 쓸 수 있습니다. 토노오퍼레이션이 현장에서 쌓은 노하우를 직접 개발한 프로그램에 담았습니다.',
    nav: '운영 프로그램',
    talk: '도입 상담',
  },
  book: {
    title: '숙소 예약대행 | 객실 판매와 요금 관리 · 토노오퍼레이션',
    description:
      '토노오퍼레이션의 숙소 예약대행은 기존 현장팀이 청소와 시설을 관리하고, 토노 예약실이 채널별 객실 판매와 요금 조정, 예약 문의부터 확정까지 맡는 서비스입니다.',
    nav: '예약대행',
    talk: '판매 상담',
  },
  renew: {
    title: '숙소 리브랜딩·리모델링과 위탁운영 | 토노오퍼레이션',
    description:
      '토노오퍼레이션은 숙소 리브랜딩의 사업성과 공사 범위를 검토하고 공간 기획, 시공, 스타일링부터 재개장 후 예약 관리와 위탁운영까지 맡습니다. 제주 구옥 프로젝트에서 철거 전 현장과 설계안을 비교해 보세요.',
    nav: '숙소 리브랜딩',
    talk: '리브랜딩 상담',
  },
  portfolio: {
    title: '제주·부산 운영 공간과 제주 구옥 프로젝트 | 토노오퍼레이션',
    description:
      '제주·부산 숙소의 운영 공간과 토노가 임차해 공사 중인 제주 구옥의 사진, 설계와 운영의 판단을 구분해 소개합니다.',
    nav: '운영 사례',
    talk: '상담 문의',
  },
  jeju: {
    title: '제주 구옥, 마당을 사이에 둔 각자의 시간 | 토노오퍼레이션',
    description:
      '제주 구옥의 안채와 별채, 옛 상가를 일행이 함께 쉬는 한 채의 숙소로 계획한 토노의 프로젝트 기록입니다.',
    nav: '제주 구옥 프로젝트',
    talk: '리브랜딩 상담',
  },
  about: {
    title: '제주 호텔 현장에서 시작한 숙소 운영팀 | 토노오퍼레이션',
    description:
      '토노오퍼레이션의 창업 멤버들이 창업 전 제주 호텔에서 함께 쌓은 경험을 소개합니다. 대형 호텔의 전문 운영 체계를 작은 숙소에도 적용하기 위해 위탁운영을 맡고 TONO를 직접 개발합니다.',
    nav: '토노 소개',
    talk: '상담 문의',
  },
  contact: {
    title: '숙소 운영 및 프로그램 도입 상담 | 토노오퍼레이션',
    description:
      '토노오퍼레이션의 숙소 위탁운영, 숙박 관리 프로그램 TONO, 예약대행, 숙소 리브랜딩 중 관심 업무를 골라 상담 내용을 확인합니다.',
    nav: '상담 문의',
    talk: '서비스 비교',
  },
} satisfies Record<Page, { title: string; description: string; nav: string; talk: string }>
export const keys = Object.keys(paths) as Page[]
export function findPage(path: string) {
  return keys.find((key) => paths[key] === path)
}
