import React, { useReducer } from 'react'

type State = { name: string }
type Action = { type: 'CHANGE_NAME'; payload: string }

const initialState: State = { name: '' }

function reducer(state: State, action: Action): State {
  switch(action.type){
    case 'CHANGE_NAME':
      return { ...state, name: action.payload }
    default:
      return state
  }
}

export default function NameReducer(){
  const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <div>
      <input
        type="text"
        value={state.name}
        onChange={e => dispatch({type: 'CHANGE_NAME', payload: e.target.value})}
        placeholder="Digite seu nome"
        style={{padding: '8px', fontSize: '16px'}}
      />
      <h1>{state.name || '...'}</h1>
    </div>
  )
}
