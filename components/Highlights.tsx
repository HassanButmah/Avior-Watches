const highlights = [
  ["bags", "شنط ستاتي", "18393762925121454"],
  ["bags", "شنط رجالي", "18110628889562921"],
  ["accessories", "إكسسوارات", "18046158110444623"],
  ["accessories", "أساور توليب", "18109432343078580"],
  ["watches", "ساعات ستاتي", "18376811806134079"],
  ["watches", "ساعات رجالي", "17981176481987704"],
  ["watches", "ساعات جلد", "17930577393145542"],
  ["watches", "ساعات أوتوماتيك", "18107232964635109"],
  ["watches", "ساعات رولكس", "18063763973229812"],
  ["eyewear", "نظارات رجالي", "18339139528300112"],
  ["eyewear", "نظارات ستاتي", "17860922499594966"],
  ["gifts", "بكجات", "18245626192314213"],
  ["gifts", "الأفراح", "18078426496804872"],
  ["gifts", "التوجيهي", "18105025003916664"],
];
export function Highlights({ category }: { category?: string }) {
  const links = highlights.filter(([cat]) => !category || cat === category);
  return links.length ? (
    <div className="categories stories">
      <small>Instagram stories</small>
      {links.map(([, label, id]) => (
        <a
          key={id}
          target="_blank"
          rel="noopener noreferrer"
          href={"https://www.instagram.com/stories/highlights/" + id + "/"}
        >
          {label} ↗
        </a>
      ))}
    </div>
  ) : null;
}
