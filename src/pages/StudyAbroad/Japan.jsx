import StudyAbroadTemplate from './StudyAbroadTemplate'
import { countries } from '../../data/countries'

export default function Japan() {
  return <StudyAbroadTemplate country={countries.find(c => c.id === 'japan')} />
}
