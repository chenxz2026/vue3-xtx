import dayjs from 'dayjs'
import { computed, ref } from 'vue'

export const useCountDown = () => {
  const time = ref(0)
  const formTime = computed(() => dayjs.unix(time.value).format('mm分ss秒'))
  const start = (currentTime) => {
    time.value = currentTime
    setInterval(() => {
      time.value--
    }, 1000)
  }
  return { formTime, start }
}
