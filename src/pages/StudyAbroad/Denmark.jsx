import StudyAbroadTemplate from './StudyAbroadTemplate'
import { countries } from '../../data/countries'

export default function Denmark() {
  return <StudyAbroadTemplate country={countries.find(c => c.id === 'denmark')} />
}
