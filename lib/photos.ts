/**
 * Ảnh chụp cảnh quan Việt Nam thật, tải về public/images/ (WebP tối ưu),
 * nguồn Pexels — Pexels License: dùng miễn phí cho mục đích thương mại,
 * không bắt buộc ghi nguồn (vẫn ghi credit tinh tế dưới ảnh và ở
 * /gioi-thieu#nguon-anh). Kiểm chứng tại trang nguồn ngày 16/12/2026.
 */
export interface SitePhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  alt: string;
  caption: string;
  author: string;
  sourceUrl: string;
  license: string;
}

export const PHOTOS = {
  muCangChai: {
    id: "mu-cang-chai",
    src: "/images/ruong-bac-thang-mu-cang-chai.webp",
    width: 1920,
    height: 1281,
    title: "Ruộng bậc thang Mù Cang Chải",
    alt: "Ruộng bậc thang mùa nước đổ ở Mù Cang Chải nhìn từ trên cao, các thửa ruộng uốn lượn theo sườn núi",
    caption: "Ruộng bậc thang Mù Cang Chải mùa nước đổ",
    author: "Quang Nguyen Vinh",
    sourceUrl: "https://www.pexels.com/photo/landscape-nature-water-earth-6348003/",
    license: "Pexels License",
  },
  haLong: {
    id: "ha-long",
    src: "/images/vinh-ha-long.webp",
    width: 1920,
    height: 1280,
    title: "Vịnh Hạ Long",
    alt: "Các đảo núi đá vôi nhô lên giữa mặt biển lặng ở vịnh Hạ Long dưới bầu trời nhiều mây",
    caption: "Núi đá vôi giữa vịnh Hạ Long",
    author: "Rachel Claire",
    sourceUrl: "https://www.pexels.com/photo/mountains-near-the-body-of-water-7264040/",
    license: "Pexels License",
  },
  hoiAnLanterns: {
    id: "hoi-an-lanterns",
    src: "/images/den-long-hoi-an.webp",
    width: 1280,
    height: 1920,
    title: "Đèn lồng Hội An",
    alt: "Những chiếc đèn lồng vàng truyền thống treo giữa tán lá xanh ở phố cổ Hội An",
    caption: "Đèn lồng vàng ở phố cổ Hội An",
    author: "Khoi Tran",
    sourceUrl:
      "https://www.pexels.com/photo/traditional-yellow-lanterns-in-h-i-an-vietnam-22669491/",
    license: "Pexels License",
  },
  tetPeach: {
    id: "tet-peach",
    src: "/images/cho-hoa-dao-tet-ha-noi.webp",
    width: 1920,
    height: 1297,
    title: "Chợ hoa đào Tết Hà Nội",
    alt: "Người dân Hà Nội đội nón lá chọn mua cành đào Tết trên phố những ngày giáp Tết Nguyên Đán",
    caption: "Chọn đào Tết trên phố Hà Nội",
    author: "Ama Journey",
    sourceUrl:
      "https://www.pexels.com/photo/busy-hanoi-street-with-people-and-peach-blossoms-36399867/",
    license: "Pexels License",
  },
  tranQuoc: {
    id: "tran-quoc",
    src: "/images/chua-tran-quoc.webp",
    width: 1920,
    height: 1280,
    title: "Chùa Trấn Quốc, Hà Nội",
    alt: "Tháp chùa Trấn Quốc mười một tầng ở Hà Nội nhìn từ dưới lên, mái ngói cong chồng lớp",
    caption: "Tháp chùa Trấn Quốc, Hà Nội",
    author: "Pragyan Bezbaruah",
    sourceUrl:
      "https://www.pexels.com/photo/tran-quoc-pagoda-in-hanoi-in-vietnam-26549918/",
    license: "Pexels License",
  },
  mekong: {
    id: "mekong",
    src: "/images/cho-noi-mekong-can-tho.webp",
    width: 1920,
    height: 1280,
    title: "Chợ nổi miền Tây, Cần Thơ",
    alt: "Những chiếc ghe gỗ chở hàng neo đậu trên sông ở chợ nổi Cần Thơ, miền Tây sông nước",
    caption: "Ghe hàng ở chợ nổi Cần Thơ",
    author: "Vietnam Tri Duong Photographer",
    sourceUrl:
      "https://www.pexels.com/photo/traditional-boats-at-the-mekong-delta-floating-market-28428671/",
    license: "Pexels License",
  },
  tamCoc: {
    id: "tam-coc",
    src: "/images/tam-coc-ninh-binh.webp",
    width: 1920,
    height: 1280,
    title: "Tam Cốc, Ninh Bình",
    alt: "Núi đá vôi soi bóng xuống dòng sông lặng ở Tam Cốc, Ninh Bình, thuyền nan neo bên bờ",
    caption: "Tam Cốc, Ninh Bình",
    author: "Yan Ho",
    sourceUrl: "https://www.pexels.com/photo/view-of-tam-coc-ninh-binh-vietnam-19757775/",
    license: "Pexels License",
  },
} as const satisfies Record<string, SitePhoto>;

export const ALL_PHOTOS: SitePhoto[] = Object.values(PHOTOS);
