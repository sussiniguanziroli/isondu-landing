import Logo from './Logo.jsx'

export default function Footer() {
  return (
<footer className="band" style={{paddingBlock:"24px"}}>
  <div className="wrap">
    <span className="logo"><Logo size={26} /></span>
    <span>isOnDu, antes SF LightBug. Tu energía, en el celular.</span>
  </div>
</footer>
  )
}
