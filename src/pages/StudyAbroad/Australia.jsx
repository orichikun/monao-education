import StudyAbroadTemplate from './StudyAbroadTemplate'
import { countries } from '../../data/countries'

export default function Australia() {
  return <StudyAbroadTemplate country={countries.find(c => c.id === 'australia')} />
}
