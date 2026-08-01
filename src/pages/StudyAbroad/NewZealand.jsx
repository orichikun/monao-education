import StudyAbroadTemplate from './StudyAbroadTemplate'
import { countries } from '../../data/countries'

export default function NewZealand() {
  return <StudyAbroadTemplate country={countries.find(c => c.id === 'new-zealand')} />
}
