export default function Logo({ size = 80 }: { size?: number }) {
  return (
    <div className="select-none text-center">
      <img src="/logo.svg" alt="GQOKA" width={size*3} className="mx-auto" />
      <div className="mt-2 text-sm tracking-widest">GQOKA</div>
    </div>
  )
}
