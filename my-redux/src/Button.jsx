
import { useDispatch } from 'react-redux'
import { addMoney, removeMoney } from './store'


export default function Button() {
  const dispatch = useDispatch();
  return (
    <div>
      <button class="flex-container" onClick={() => dispatch(addMoney(2000))}>
        Add 2000
      </button>
      <button onClick={() => dispatch(removeMoney(1500))}>
        Remove 1500
      </button>
    </div>
  )
}