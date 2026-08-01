import StudyAbroadTemplate from './StudyAbroadTemplate'
import { countries } from '../../data/countries'

export default function SouthKorea() {
  return <StudyAbroadTemplate country={countries.find(c => c.id === 'south-korea')} />
}
