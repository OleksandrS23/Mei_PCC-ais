import {v4 as uuid} from 'uuid'

export default function genCode():string {
  return uuid().split('-')[0]
}