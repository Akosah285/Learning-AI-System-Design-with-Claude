import type { LessonData } from '../../types'
import { balanceAnswerOptions } from './balanceAnswerOptions'

import { lesson as ch01l01 } from './ch01/lesson1'
import { lesson as ch01l02 } from './ch01/lesson2'
import { lesson as ch01l03 } from './ch01/lesson3'
import { lesson as ch01l04 } from './ch01/lesson4'
import { lesson as ch01l05 } from './ch01/lesson5'
import { lesson as ch01l06 } from './ch01/lesson6'
import { lesson as ch02l01 } from './ch02/lesson1'
import { lesson as ch02l02 } from './ch02/lesson2'
import { lesson as ch02l03 } from './ch02/lesson3'
import { lesson as ch03l01 } from './ch03/lesson1'
import { lesson as ch03l02 } from './ch03/lesson2'
import { lesson as ch03l03 } from './ch03/lesson3'
import { lesson as ch04l01 } from './ch04/lesson1'
import { lesson as ch04l02 } from './ch04/lesson2'
import { lesson as ch04l03 } from './ch04/lesson3'
import { lesson as ch05l01 } from './ch05/lesson1'
import { lesson as ch05l02 } from './ch05/lesson2'
import { lesson as ch05l03 } from './ch05/lesson3'
import { lesson as ch06l01 } from './ch06/lesson1'
import { lesson as ch06l02 } from './ch06/lesson2'
import { lesson as ch06l03 } from './ch06/lesson3'
import { lesson as ch07l01 } from './ch07/lesson1'
import { lesson as ch07l02 } from './ch07/lesson2'
import { lesson as ch07l03 } from './ch07/lesson3'
import { lesson as ch08l01 } from './ch08/lesson1'
import { lesson as ch08l02 } from './ch08/lesson2'
import { lesson as ch08l03 } from './ch08/lesson3'
import { lesson as ch09l01 } from './ch09/lesson1'
import { lesson as ch09l02 } from './ch09/lesson2'
import { lesson as ch09l03 } from './ch09/lesson3'
import { lesson as ch10l01 } from './ch10/lesson1'
import { lesson as ch10l02 } from './ch10/lesson2'
import { lesson as ch10l03 } from './ch10/lesson3'
import { lesson as ch11l01 } from './ch11/lesson1'
import { lesson as ch11l02 } from './ch11/lesson2'
import { lesson as ch11l03 } from './ch11/lesson3'

const SOURCE_LESSONS: Record<string, LessonData> = {
  ch01l01, ch01l02, ch01l03, ch01l04, ch01l05, ch01l06,
  ch02l01, ch02l02, ch02l03,
  ch03l01, ch03l02, ch03l03,
  ch04l01, ch04l02, ch04l03,
  ch05l01, ch05l02, ch05l03,
  ch06l01, ch06l02, ch06l03,
  ch07l01, ch07l02, ch07l03,
  ch08l01, ch08l02, ch08l03,
  ch09l01, ch09l02, ch09l03,
  ch10l01, ch10l02, ch10l03,
  ch11l01, ch11l02, ch11l03,
}

export const LESSONS = balanceAnswerOptions(SOURCE_LESSONS)
