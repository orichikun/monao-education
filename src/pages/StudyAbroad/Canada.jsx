import StudyAbroadTemplate from './StudyAbroadTemplate'
import { countries } from '../../data/countries'

export default function Canada() {
  return <StudyAbroadTemplate country={countries.find(c => c.id === 'canada')} />
}
