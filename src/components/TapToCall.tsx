import { business } from '../data/BusinessData'

export default function TapToCall() {
  return (
    <div className="tap-to-call">
      <a href={`tel:${business.phone}`}>📞 Tap to Call — Free Estimate</a>
    </div>
  )
}
