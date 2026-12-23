// The phone design uses shorter copy in places. Only one version is ever
// displayed, so screen readers get just that one too.
export default function Copy({ phone, desktop }) {
  return (
    <>
      <span className="md:hidden">{phone}</span>
      <span className="max-md:hidden">{desktop}</span>
    </>
  )
}
