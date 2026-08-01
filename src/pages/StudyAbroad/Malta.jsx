import StudyAbroadTemplate from './StudyAbroadTemplate'
import { countries } from '../../data/countries'

export default function Malta() {
  return <StudyAbroadTemplate country={countries.find(c => c.id === 'malta')} />
}
