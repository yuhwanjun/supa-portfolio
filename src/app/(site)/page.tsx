import Image from 'next/image';
import { getPayload } from 'payload';
import config from '@payload-config';

export const dynamic = 'force-dynamic';

const menu = [
  { photo: 'classic', tag: 'BEST SELLER', en: 'CLASSIC DOUBLE', name: '클래식 더블', price: '9,800', copy: '두 장의 스매시 패티와 진한 체다치즈. 번클럽의 가장 완벽한 시작.' },
  { photo: 'bacon', tag: 'CLUB PICK', en: 'SMOKY BACON', name: '스모키 베이컨', price: '11,300', copy: '바삭한 베이컨, 깊은 스모키 바비큐 소스. 한 입 가득 쌓아 올린 풍미.' },
  { photo: 'chicken', tag: 'SPICY', en: 'HOT CRISPY CHICKEN', name: '핫 크리스피 치킨', price: '9,300', copy: '바삭하게 튀긴 치킨에 매콤한 킥. 자꾸만 생각나는 기분 좋은 자극.' },
];

const values = [
  ['매일 신선하게', '냉동하지 않은 100% 소고기. 좋은 재료는 맛으로 말하니까.'],
  ['주문하면, 그때부터', '미리 만들어 두지 않아요. 가장 맛있는 순간에 만나요.'],
  ['누구와 와도, 좋은 시간', '혼자여도, 친구와 함께여도. 여기는 모두를 위한 번클럽.'],
];

export default async function Portfolio() {
  const cms = await getPayload({ config });
  const { docs: projects } = await cms.find({ collection: 'projects', pagination: false, sort: 'slug', overrideAccess: false });
  return (
    <>
      <header className="nav wrap" id="top">
        <a href="#top" className="wordmark">BUN CLUB</a>
        <span className="tagline">버거에 진심인 사람들</span>
        <nav aria-label="주 메뉴"><a href="#menu">메뉴</a><a href="#story">브랜드 스토리</a><a href="#visit">매장 안내</a></nav>
        <a className="button" href="#projects">프로젝트 보기 ↗</a>
      </header>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">SMASHED FRESH. EVERY DAY.</p>
            <h1>GOOD BUNS.<br />GREAT DAYS.</h1>
            <h2>한 입 베어 물면, 좋은 하루가 시작돼.</h2>
            <p>매일 굽는 번, 제대로 눌러 구운 100% 소고기 패티.<br />복잡한 건 빼고, 맛있는 것만 꽉 채웠어요.</p>
            <a className="button" href="#menu">우리의 버거 만나기 ↗</a>
            <small>FRESH BEEF　/　HANDCRAFTED　/　NO SHORTCUTS</small>
          </div>
          <figure className="hero-photo"><Image src="/bun-club/hero.jpg" alt="녹은 치즈와 스매시 패티를 겹겹이 쌓은 클래식 더블 버거" fill preload sizes="(max-width: 700px) 100vw, 55vw" /><span className="stamp"><b>THE DOUBLE</b>오늘도, 더블로 맛있게.</span><figcaption>01　/　번클럽 클래식 더블</figcaption></figure>
        </section>
        <div className="strip" aria-hidden="true">SMASH IT. LOVE IT. REPEAT.　　 ✦　　 100% FRESH BEEF　　 ✦　　 MADE FOR YOUR GOOD DAY　　 ✦　　 SMASH IT. LOVE IT.</div>
        <section id="menu" className="wrap block">
          <p className="eyebrow red">MEET YOUR NEXT FAVORITE</p>
          <div className="section-head"><h2>THE CLUB CLASSICS</h2><p>취향은 달라도, 맛있는 건 통하니까.</p></div>
          <div className="menu-grid">{menu.map(item => <article key={item.photo}>
            <figure><Image src={'/bun-club/' + item.photo + '.jpg'} alt={item.name} width={422} height={285} sizes="(max-width: 700px) 100vw, 31vw" /><span className="label">{item.tag}</span></figure>
            <p className="eyebrow red">{item.en}</p><div className="item-heading"><h3>{item.name}</h3><b>₩{item.price}</b></div><p className="description">{item.copy}</p>
          </article>)}</div>
        </section>
        <section id="story" className="story">
          <div className="story-photo"><Image src="/bun-club/kitchen.jpg" alt="뜨거운 철판 위에서 패티를 눌러 굽는 주방" fill sizes="(max-width: 700px) 100vw, 49vw" /></div>
          <div className="story-copy"><p className="eyebrow">A LITTLE MESSY. A LOT OF SOUL.</p><h2>NO SHORTCUTS.<br />JUST GOOD BURGERS.</h2><h3>좋은 버거에, 지름길은 없으니까.</h3><p>뜨거운 그릴 위에서 눌러 굽는 순간의 소리.<br />갓 구운 번 사이로 녹아드는 치즈.<br />우리는 그 당연한 것들을, 매일 제대로 만듭니다.</p><a href="#values">번클럽 이야기 더 보기 ↗</a></div>
        </section>
        <section id="values" className="wrap block"><h2 className="eyebrow">THE BUN CLUB WAY</h2><ol className="values">{values.map(([title, copy], index) => <li key={title}><b>0{index + 1}</b><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol></section>
        <section id="visit" className="visit wrap"><div><p className="eyebrow">YOUR NEIGHBORHOOD BURGER CLUB</p><h2>SAME CLUB.<br />YOUR SPOT.</h2><p>가까운 번클럽에서, 따끈하게 만나요.</p></div><div className="store"><strong>COME HUNGRY, LEAVE HAPPY.</strong><h3>번클럽 성수</h3><p>성수의 골목에서 만나는 우리의 첫 번째 클럽</p><hr /><span className="eyebrow red">OPEN EVERY DAY</span><h3>11:30 – 21:00</h3><p>라스트 오더 20:30</p></div></section>
        <section id="projects" className="wrap block"><p className="eyebrow red">PORTFOLIO</p><h2 className="display">PROJECTS</h2>{projects.map(project => <article key={project.slug} className="project"><h3>{project.title}</h3><p>{project.summary}</p></article>)}{!projects.length && <p>프로젝트를 준비하고 있습니다.</p>}</section>
      </main>
      <footer className="wrap"><div><a className="wordmark" href="#top">BUN CLUB</a><p>좋은 버거, 좋은 사람들, 좋은 하루.</p></div><a href="#top">맨 위로 ↑</a></footer>
    </>
  );
}
