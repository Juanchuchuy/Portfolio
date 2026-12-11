import './styles/QuickButtons.css'

export default function QuickButtons({items}) {


  
  return (
    <>
       <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="liquid-glass-filter" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="1" seed="3" result="ruido" />
          <feGaussianBlur in="ruido" stdDeviation="2" result="suave" />
          <feDisplacementMap in="SourceGraphic" in2="suave" scale="28" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>


      <div className="quickContainer"
        style={{
          opacity: 1, 
          pointerEvents: "auto",
          transition: "opacity 1.6s ease",
        }}
      >
        {items.map((it) => (
         <a key={it.nombre} href={it.href} className={it.brillo ? 'btn btn-brillo' : 'btn'}>
              {it.nombre}
         </a>
        ))}
      </div>
    </>
  );
}