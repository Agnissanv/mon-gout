import {useEffect,useMemo,useState} from 'react';
import {ArrowRight,Check,ChevronDown,Clock3,Heart,Instagram,MapPin,Menu as MenuIcon,MessageCircle,Minus,Phone,Plus,Search,ShoppingBag,Star,UtensilsCrossed,X} from 'lucide-react';
import menu from './data/menu.json'; import restaurant from './data/restaurant.json'; import testimonials from './data/testimonials.json';

type Item=typeof menu[number]; type Cart=Record<string,number>;
const money=(n:number)=>new Intl.NumberFormat('fr-FR').format(n)+' FCFA';
const categories=['Tout','À partager','Les classiques','Sur le pouce','Fraîcheur','Boissons'];

function Logo({light=false}:{light?:boolean}){return <div className="flex items-center gap-3"><div className={`relative grid h-11 w-11 place-items-center rounded-full border-2 ${light?'border-lime text-lime':'border-forest text-forest'}`}><span className="serif text-xl font-bold">M</span><span className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 ${light?'border-forest bg-clay':'border-cream bg-lime'}`}/></div><div><div className={`serif text-xl font-bold tracking-tight ${light?'text-white':'text-ink'}`}>Mon Goût</div><div className={`text-[9px] uppercase tracking-[.24em] ${light?'text-white/60':'text-ink/50'}`}>Marcory · Abidjan</div></div></div>}
function Button({children,onClick,variant='dark',className=''}:{children:React.ReactNode,onClick?:()=>void,variant?:'dark'|'lime'|'ghost',className?:string}){let c=variant==='lime'?'bg-lime text-ink hover:bg-[#d7e957]':variant==='ghost'?'border border-ink/15 bg-white/50 text-ink hover:bg-white':'bg-forest text-white hover:bg-[#315a45]';return <button onClick={onClick} className={`focus-ring inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold transition ${c} ${className}`}>{children}</button>}

export default function App(){
 const [view,setView]=useState<'home'|'menu'|'about'|'contact'|'favorites'>('home');
const [cart,setCart]=useState<Cart>({});
const [favorites,setFavorites]=useState<string[]>(()=>{
  try{
    const saved=localStorage.getItem('mon-gout-favorites');
    return saved ? JSON.parse(saved) : [];
  }catch{
    return [];
  }
});
const [cartOpen,setCartOpen]=useState(false);
const [mobile,setMobile]=useState(false);
const [query,setQuery]=useState('');
const [cat,setCat]=useState('Tout');
const [toast,setToast]=useState('');

useEffect(()=>{
  localStorage.setItem('mon-gout-favorites',JSON.stringify(favorites));
},[favorites]);
 const count=Object.values(cart).reduce((a,b)=>a+b,0); const total=menu.reduce((s,i)=>s+(cart[i.id]||0)*i.price,0);
 const add=(id:string)=>{setCart(c=>({...c,[id]:(c[id]||0)+1})); const i=menu.find(x=>x.id===id)!; setToast(`${i.name} ajouté au panier`);setTimeout(()=>setToast(''),1800)};
 const remove=(id:string)=>setCart(c=>{const n={...c}; n[id]=(n[id]||0)-1;if(n[id]<=0)delete n[id];return n});
 const wa=()=>{const lines=menu.filter(i=>cart[i.id]).map(i=>`${cart[i.id]} × ${i.name} — ${money(cart[i.id]*i.price)}`).join('%0A'); const text=`Bonjour Mon Goût 👋%0AJe souhaite commander :%0A%0A${lines}%0A%0ATotal : ${money(total)}%0A%0AJe souhaite connaître les modalités de retrait/livraison.`; window.open(`https://wa.me/${restaurant.whatsapp}?text=${text}`,'_blank')};
 const nav=(v:typeof view)=>{setView(v);setMobile(false);window.scrollTo({top:0,behavior:'smooth'})};
 const filtered=useMemo(()=>menu.filter(i=>(cat==='Tout'||i.category===cat)&&(!query||`${i.name} ${i.description}`.toLowerCase().includes(query.toLowerCase()))),[cat,query]);
 return <div className="grain min-h-screen bg-cream text-ink">
  <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur-md">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
    <button className="focus-ring" onClick={()=>nav('home')} aria-label="Accueil"><Logo/></button>
    <nav className="hidden items-center gap-8 md:flex">
      <button onClick={()=>nav('home')} className={`text-sm ${view==='home'?'font-bold':'text-ink/60 hover:text-ink'}`}>Accueil</button>
      <button onClick={()=>nav('menu')} className={`text-sm ${view==='menu'?'font-bold':'text-ink/60 hover:text-ink'}`}>La carte</button>
      <button onClick={()=>nav('favorites')} className={`text-sm ${view==='favorites'?'font-bold':'text-ink/60 hover:text-ink'}`}>
        Mes favoris
        {favorites.length>0 && (
          <span className="ml-2 text-clay">({favorites.length})</span>
        )}
      </button>
      <button onClick={()=>nav('about')} className={`text-sm ${view==='about'?'font-bold':'text-ink/60 hover:text-ink'}`}>Notre histoire</button>
      <button onClick={()=>nav('contact')} className={`text-sm ${view==='contact'?'font-bold':'text-ink/60 hover:text-ink'}`}>Contact</button>
    </nav>
      <div className="flex items-center gap-2">
        <button onClick={()=>setCartOpen(true)} className="focus-ring relative flex h-11 w-11 items-center justify-center border border-ink/10 bg-white/50 hover:bg-white"><ShoppingBag size={19}/>{count>0&&<span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-clay text-[10px] font-bold text-white">{count}</span>}</button>
        <button onClick={()=>setMobile(!mobile)} className="focus-ring flex h-11 w-11 items-center justify-center border border-ink/10 md:hidden">{mobile?<X/>:<MenuIcon/>}</button>
        </div></div>
        {mobile&&<div className="border-t border-ink/10 bg-cream px-5 py-4 md:hidden"><div className="flex flex-col gap-4">
        <button className="text-left" onClick={()=>nav('home')}>Accueil</button>
        <button className="text-left" onClick={()=>nav('menu')}>La carte</button>
        <button className="text-left" onClick={()=>nav('favorites')}>
          Mes favoris
          {favorites.length>0 && <span className="ml-2 text-clay">({favorites.length})</span>}
        </button>
        <button className="text-left" onClick={()=>nav('about')}>Notre histoire</button>
        <button className="text-left" onClick={()=>nav('contact')}>Contact</button>
      </div></div>}
      </header>
  {view==='home'&&
  <Home
    nav={nav}
    add={add}
    favorites={favorites}
    setFavorites={setFavorites}
  />
}

{view==='menu'&&
  <MenuPage
    filtered={filtered}
    query={query}
    setQuery={setQuery}
    cat={cat}
    setCat={setCat}
    add={add}
    favorites={favorites}
    setFavorites={setFavorites}
  />
}

{view==='favorites'&&
  <FavoritesPage
    favorites={favorites}
    setFavorites={setFavorites}
    add={add}
    nav={nav}
  />
}

{view==='about'&&<About nav={nav}/>}
{view==='contact'&&<Contact/>}
  <footer className="bg-forest px-5 py-14 text-white lg:px-8"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.3fr_.7fr_.7fr]"><div><Logo light/><p className="mt-5 max-w-sm text-sm leading-7 text-white/65">Une table à Marcory pensée autour d’une idée simple : bien manger, bien partager, et repartir avec l’envie de revenir.</p></div><div><div className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-lime">Navigation</div><div className="space-y-3 text-sm text-white/70"><button className="block hover:text-white" onClick={()=>nav('menu')}>La carte</button><button className="block hover:text-white" onClick={()=>nav('about')}>Notre histoire</button><button className="block hover:text-white" onClick={()=>nav('contact')}>Contact</button></div></div><div><div className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-lime">Nous trouver</div><p className="text-sm leading-7 text-white/70">{restaurant.address}<br/>{restaurant.hours[0]}<br/>{restaurant.hours[1]}</p><a className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-lime" href={`https://wa.me/${restaurant.whatsapp}`} target="_blank"><MessageCircle size={16}/> WhatsApp</a></div></div><div className="mx-auto mt-12 flex max-w-7xl flex-col gap-2 border-t border-white/10 pt-5 text-xs text-white/40 md:flex-row md:justify-between"><span>© 2026 Mon Goût. Concept de démonstration.</span><span>Les coordonnées affichées sont provisoires.</span></div></footer>
  {cartOpen&&<CartDrawer cart={cart} total={total} remove={remove} add={add} onClose={()=>setCartOpen(false)} wa={wa}/>} {toast&&<div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 bg-ink px-4 py-3 text-sm font-bold text-white shadow-xl"><Check className="mr-2 inline" size={16}/>{toast}</div>}
 </div>
}

function Home({nav,add,favorites,setFavorites}:{nav:(v:any)=>void,add:(id:string)=>void,favorites:string[],setFavorites:React.Dispatch<React.SetStateAction<string[]>>}){const popular=menu.filter(i=>i.popular);return <main>
 <section className="relative overflow-hidden bg-forest text-white"><div className="mx-auto grid max-w-7xl items-end gap-10 px-5 py-16 lg:grid-cols-[.9fr_1.1fr] lg:px-8 lg:py-24"><div className="relative z-10 pb-2"><div className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[.28em] text-lime"><span className="h-px w-8 bg-lime"/> Restaurant · Marcory</div><h1 className="serif max-w-2xl text-6xl leading-[.95] tracking-[-.04em] sm:text-7xl lg:text-[6.8rem]">Le goût qui vous <em className="font-normal text-lime">ressemble.</em></h1><p className="mt-7 max-w-lg text-base leading-7 text-white/70">Une cuisine généreuse, une ambiance vivante et cette petite chose qui fait toute la différence : l’envie de partager.</p><div className="mt-9 flex flex-wrap gap-3"><Button variant="lime" onClick={()=>nav('menu')}>Voir la carte <ArrowRight size={17}/></Button><Button variant="ghost" onClick={()=>nav('contact')} className="border-white/20 bg-transparent text-white hover:bg-white/10">Nous trouver</Button></div></div><div className="relative min-h-[430px] overflow-hidden border border-white/10 bg-[#152c22] lg:min-h-[590px]"><img className="h-full w-full object-cover opacity-85 mix-blend-screen" src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=90" alt="Ambiance de restaurant"/><div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent to-transparent"/><div className="absolute bottom-5 left-5 border border-white/20 bg-forest/70 px-4 py-3 backdrop-blur"><div className="text-[10px] uppercase tracking-[.22em] text-lime">Signature</div><div className="serif mt-1 text-xl">Le plaisir d’abord.</div></div></div></div><div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-lime/20"/></section>
 <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8"><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><div className="text-xs font-bold uppercase tracking-[.22em] text-clay">À la une</div><h2 className="serif mt-3 text-4xl leading-tight sm:text-5xl">Ce qu’on vient goûter chez nous.</h2><p className="mt-5 max-w-md text-sm leading-7 text-ink/60">Une sélection de plats pensée pour donner envie de commander maintenant, et de revenir demain.</p></div><div className="grid gap-px bg-ink/10 sm:grid-cols-2">{popular.slice(0,4).map((i,idx)=><FoodCard key={i.id} item={i} index={idx} add={add} fav={favorites.includes(i.id)} toggle={()=>setFavorites(f=>f.includes(i.id)?f.filter(x=>x!==i.id):[...f,i.id])}/>)}</div></div></section>
 <section className="bg-[#e7dfd0] px-5 py-20 lg:px-8"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_.9fr]"><div className="overflow-hidden"><img className="h-full min-h-[420px] w-full object-cover" src="https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1200&q=90" alt="Table conviviale"/></div><div className="flex flex-col justify-center"><div className="text-xs font-bold uppercase tracking-[.22em] text-clay">L’esprit Mon Goût</div><h2 className="serif mt-3 text-5xl leading-[1.05]">Une adresse où l’on mange comme on aime.</h2><p className="mt-6 text-base leading-8 text-ink/65">Mon Goût est pensé comme un lieu de quartier avec une ambition simple : mettre du caractère dans l’assiette sans compliquer le plaisir.</p><div className="mt-8 grid grid-cols-2 gap-6 border-y border-ink/10 py-6"><div><div className="serif text-3xl">01</div><div className="mt-1 text-xs uppercase tracking-widest text-ink/50">Générosité</div></div><div><div className="serif text-3xl">02</div><div className="mt-1 text-xs uppercase tracking-widest text-ink/50">Convivialité</div></div></div><button onClick={()=>nav('about')} className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-bold underline decoration-clay underline-offset-4">Découvrir notre histoire <ArrowRight size={16}/></button></div></div></section>
 <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><div className="text-xs font-bold uppercase tracking-[.22em] text-clay">La carte</div><h2 className="serif mt-3 text-5xl">À table.</h2></div><Button onClick={()=>nav('menu')}>Explorer toute la carte <ArrowRight size={17}/></Button></div><div className="mt-10 grid gap-5 md:grid-cols-3">{menu.slice(0,3).map(i=><MiniDish key={i.id} item={i} add={add}/>)}</div></section>
 <section className="bg-forest px-5 py-20 text-white lg:px-8"><div className="mx-auto max-w-5xl text-center"><Star className="mx-auto text-lime" fill="currentColor" size={20}/><h2 className="serif mt-5 text-4xl sm:text-5xl">« On vient pour manger. On revient pour l’ambiance. »</h2><p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60">Une promesse de marque provisoire, en attendant les vrais mots de l’équipe Mon Goût et de ses premiers clients.</p></div></section>
 </main>}

function FoodCard({item,index,add,fav,toggle}:{item:Item,index:number,add:(id:string)=>void,fav:boolean,toggle:()=>void}){return <article className="group relative bg-cream p-4 sm:p-5"><div className="relative aspect-[4/3] overflow-hidden bg-ink/5"><img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/><button aria-label="Favori" onClick={toggle} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-cream/90"><Heart size={16} fill={fav?'currentColor':'none'}/></button>{index===0&&<span className="absolute bottom-3 left-3 bg-lime px-2 py-1 text-[9px] font-bold uppercase tracking-widest">Signature</span>}</div><div className="flex items-start justify-between gap-3 pt-4"><div><h3 className="serif text-xl">{item.name}</h3><p className="mt-1 text-xs leading-5 text-ink/55">{item.description}</p></div><span className="whitespace-nowrap text-sm font-bold">{money(item.price)}</span></div><button onClick={()=>add(item.id)} className="mt-4 flex w-full items-center justify-between border-t border-ink/10 pt-3 text-xs font-bold uppercase tracking-wider"><span>Ajouter</span><Plus size={16}/></button></article>}
function MiniDish({item,add}:{item:Item,add:(id:string)=>void}){return <article className="group flex gap-4 border-b border-ink/10 pb-5"><img src={item.image} className="h-24 w-24 object-cover" alt=""/><div className="flex-1"><div className="flex justify-between gap-3"><h3 className="serif text-xl">{item.name}</h3><span className="text-sm font-bold">{money(item.price)}</span></div><p className="mt-1 text-xs leading-5 text-ink/55">{item.description}</p><button onClick={()=>add(item.id)} className="mt-2 text-xs font-bold uppercase tracking-widest text-clay">Ajouter +</button></div></article>}

function MenuPage({filtered,query,setQuery,cat,setCat,add,favorites,setFavorites}:{filtered:Item[],query:string,setQuery:(x:string)=>void,cat:string,setCat:(x:string)=>void,add:(id:string)=>void,favorites:string[],setFavorites:React.Dispatch<React.SetStateAction<string[]>>}){return <main className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20"><div className="max-w-3xl"><div className="text-xs font-bold uppercase tracking-[.22em] text-clay">La carte Mon Goût</div><h1 className="serif mt-3 text-6xl leading-none sm:text-7xl">Choisissez votre goût.</h1><p className="mt-6 max-w-xl text-sm leading-7 text-ink/60">Des incontournables généreux, quelques envies fraîches et des boissons pour faire durer le moment.</p></div><div className="mt-12 flex flex-col gap-4 border-y border-ink/10 py-5 lg:flex-row lg:items-center lg:justify-between"><div className="flex gap-2 overflow-x-auto pb-1">{categories.map(c=><button key={c} onClick={()=>setCat(c)} className={`whitespace-nowrap px-4 py-2 text-xs font-bold uppercase tracking-wider ${cat===c?'bg-forest text-white':'bg-white/50 text-ink/55 hover:text-ink'}`}>{c}</button>)}</div><div className="flex items-center gap-2 border border-ink/10 bg-white/40 px-3 py-2 lg:w-72"><Search size={16} className="text-ink/40"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher un plat…" className="w-full bg-transparent text-sm outline-none"/></div></div><div className="mt-10 grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((i,n)=><FoodCard key={i.id} item={i} index={n} add={add} fav={favorites.includes(i.id)} toggle={()=>setFavorites(f=>f.includes(i.id)?f.filter(x=>x!==i.id):[...f,i.id])}/>)}</div>{filtered.length===0&&<div className="py-24 text-center"><UtensilsCrossed className="mx-auto text-ink/25" size={32}/><h3 className="serif mt-4 text-2xl">Aucun plat trouvé.</h3><p className="mt-2 text-sm text-ink/50">Essayez une autre recherche ou une autre catégorie.</p></div>}</main>}

function About({nav}:{nav:(v:any)=>void}){return <main><section className="bg-forest px-5 py-20 text-white lg:px-8"><div className="mx-auto max-w-7xl"><div className="max-w-3xl"><div className="text-xs font-bold uppercase tracking-[.22em] text-lime">Notre histoire</div><h1 className="serif mt-4 text-6xl leading-none sm:text-8xl">Mon Goût, c’est d’abord une envie.</h1><p className="mt-7 max-w-xl text-base leading-8 text-white/65">Une envie de faire une place aux goûts qui rassemblent, aux assiettes généreuses et aux moments qui méritent qu’on s’attarde.</p></div></div></section><section className="mx-auto max-w-7xl px-5 py-20 lg:px-8"><div className="grid gap-12 lg:grid-cols-2"><img className="h-[560px] w-full object-cover" src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=90" alt="Table et cuisine"/><div className="flex flex-col justify-center"><div className="text-xs font-bold uppercase tracking-[.22em] text-clay">Une identité à construire</div><h2 className="serif mt-4 text-5xl">Le début d’une belle histoire.</h2><p className="mt-6 leading-8 text-ink/60">Aujourd’hui, Mon Goût est une marque en construction. Le site pose une première identité digitale forte ; les textes, les recettes, les photos et les détails de l’équipe pourront ensuite être remplacés par les contenus officiels.</p><div className="mt-8 space-y-5 border-t border-ink/10 pt-7"><div className="flex gap-4"><div className="serif text-2xl">01</div><div><b>Une table accessible</b><p className="mt-1 text-sm leading-6 text-ink/55">Une expérience claire, chaleureuse et sans cérémonial inutile.</p></div></div><div className="flex gap-4"><div className="serif text-2xl">02</div><div><b>Du caractère</b><p className="mt-1 text-sm leading-6 text-ink/55">Des goûts francs et une identité visuelle qui ne ressemble pas à toutes les autres.</p></div></div><div className="flex gap-4"><div className="serif text-2xl">03</div><div><b>Le partage</b><p className="mt-1 text-sm leading-6 text-ink/55">Une cuisine qui accompagne les retrouvailles, les déjeuners et les soirées.</p></div></div></div><button onClick={()=>nav('menu')} className="mt-9 inline-flex w-fit items-center gap-2 text-sm font-bold">Découvrir la carte <ArrowRight size={16}/></button></div></div></section></main>}

function Contact(){return <main className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24"><div className="grid gap-12 lg:grid-cols-[1fr_.8fr]"><div><div className="text-xs font-bold uppercase tracking-[.22em] text-clay">Nous trouver</div><h1 className="serif mt-3 text-6xl leading-none sm:text-7xl">À bientôt à Marcory.</h1><p className="mt-6 max-w-xl text-base leading-8 text-ink/60">Les informations ci-dessous sont des contenus provisoires : remplace-les par les coordonnées officielles de Mon Goût avant publication.</p><div className="mt-10 space-y-6"><div className="flex gap-4"><MapPin className="text-clay"/><div><b>Adresse</b><p className="mt-1 text-sm text-ink/55">{restaurant.address}</p></div></div><div className="flex gap-4"><Clock3 className="text-clay"/><div><b>Horaires</b><p className="mt-1 text-sm leading-6 text-ink/55">{restaurant.hours.map(x=><span className="block" key={x}>{x}</span>)}</p></div></div><div className="flex gap-4"><Phone className="text-clay"/><div><b>Téléphone</b><p className="mt-1 text-sm text-ink/55">{restaurant.phone}</p></div></div></div><div className="mt-10 flex flex-wrap gap-3"><a href={`https://wa.me/${restaurant.whatsapp}`} target="_blank"><Button variant="lime"><MessageCircle size={17}/> Écrire sur WhatsApp</Button></a><a href="https://instagram.com" target="_blank"><Button variant="ghost"><Instagram size={17}/> Instagram</Button></a></div></div><div className="min-h-[480px] bg-forest p-8 text-white"><div className="h-full border border-white/15 p-6"><div className="flex h-full flex-col justify-between"><div><Logo light/><div className="mt-16 text-xs uppercase tracking-[.2em] text-white/45">Marcory · Abidjan</div><div className="serif mt-3 text-4xl">Votre prochaine table commence ici.</div></div><div className="text-sm leading-7 text-white/60">{restaurant.note}</div></div></div></div></div></main>}

function CartDrawer({cart,total,remove,add,onClose,wa}:{cart:Cart,total:number,remove:(id:string)=>void,add:(id:string)=>void,onClose:()=>void,wa:()=>void}){const items=menu.filter(i=>cart[i.id]);return <div className="fixed inset-0 z-50"><button aria-label="Fermer" onClick={onClose} className="absolute inset-0 bg-ink/50"/><aside className="absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-cream p-5 shadow-2xl sm:p-7"><div className="flex items-center justify-between border-b border-ink/10 pb-5"><div><div className="text-xs font-bold uppercase tracking-[.2em] text-clay">Votre sélection</div><h2 className="serif mt-1 text-3xl">Le panier.</h2></div><button onClick={onClose} className="focus-ring grid h-10 w-10 place-items-center border border-ink/10"><X/></button></div>{items.length===0?<div className="grid min-h-[60vh] place-items-center text-center"><div><ShoppingBag className="mx-auto text-ink/25" size={38}/><h3 className="serif mt-4 text-2xl">Votre panier est vide.</h3><p className="mt-2 text-sm text-ink/50">Ajoutez quelques plats pour commencer.</p></div></div>:<><div className="divide-y divide-ink/10">{items.map(i=><div key={i.id} className="flex gap-3 py-5"><img src={i.image} className="h-20 w-20 object-cover"/><div className="flex-1"><div className="flex justify-between gap-3"><h3 className="serif text-lg leading-tight">{i.name}</h3><b className="text-sm">{money(i.price*cart[i.id])}</b></div><div className="mt-3 flex items-center gap-2"><button onClick={()=>remove(i.id)} className="grid h-7 w-7 place-items-center border border-ink/10"><Minus size={13}/></button><span className="w-5 text-center text-xs font-bold">{cart[i.id]}</span><button onClick={()=>add(i.id)} className="grid h-7 w-7 place-items-center border border-ink/10"><Plus size={13}/></button></div></div></div>)}</div><div className="mt-6 border-t-2 border-ink pt-5"><div className="flex justify-between text-sm"><span>Total</span><b>{money(total)}</b></div><p className="mt-3 text-xs leading-5 text-ink/50">La commande est transmise à Mon Goût via WhatsApp. Le paiement et la livraison seront confirmés directement avec le restaurant.</p><Button variant="lime" onClick={wa} className="mt-5 w-full">Commander sur WhatsApp <ArrowRight size={17}/></Button></div></>}</aside></div>}


function FavoritesPage({
  favorites,
  setFavorites,
  add,
  nav
}:{
  favorites:string[];
  setFavorites:React.Dispatch<React.SetStateAction<string[]>>;
  add:(id:string)=>void;
  nav:(v:any)=>void;
}){
  const favoriteItems=menu.filter(item=>favorites.includes(item.id));

  const removeFavorite=(id:string)=>{
    setFavorites(current=>current.filter(itemId=>itemId!==id));
  };

  return (
    <main className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.22em] text-clay">
          <Heart size={14} fill="currentColor"/>
          Vos coups de cœur
        </div>

        <h1 className="serif mt-3 text-6xl leading-none sm:text-7xl">
          Mes favoris.
        </h1>

        <p className="mt-6 max-w-xl text-sm leading-7 text-ink/60">
          Retrouvez ici les plats que vous avez envie de retrouver.
        </p>
      </div>

      {favoriteItems.length===0 ? (
        <div className="mt-16 border-t border-ink/10 py-24 text-center">
          <Heart
            className="mx-auto text-ink/20"
            size={42}
          />

          <h2 className="serif mt-5 text-3xl">
            Aucun favori pour le moment.
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ink/50">
            Parcourez notre carte et cliquez sur le cœur d’un plat
            pour le retrouver facilement ici.
          </p>

          <Button
            onClick={()=>nav('menu')}
            variant="lime"
            className="mt-7"
          >
            Découvrir la carte
            <ArrowRight size={17}/>
          </Button>
        </div>
      ) : (
        <>
          <div className="mt-12 flex items-center justify-between border-y border-ink/10 py-5">
            <span className="text-sm text-ink/55">
              {favoriteItems.length} plat{favoriteItems.length>1?'s':''} enregistré{favoriteItems.length>1?'s':''}
            </span>

            <button
              onClick={()=>setFavorites([])}
              className="text-xs font-bold uppercase tracking-wider text-clay hover:underline"
            >
              Tout retirer
            </button>
          </div>

          <div className="mt-10 grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {favoriteItems.map((item,index)=>(
              <FoodCard
                key={item.id}
                item={item}
                index={index}
                add={add}
                fav={true}
                toggle={()=>removeFavorite(item.id)}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
}