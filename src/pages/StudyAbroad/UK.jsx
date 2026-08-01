import StudyAbroadTemplate from './StudyAbroadTemplate'
import { countries } from '../../data/countries'

export default function UK() {
  return <StudyAbroadTemplate country={countries.find(c => c.id === 'uk')} />
}
