import { useCountUp } from '../../hooks/useCountUp'

export default function Counter({ value, prefix = '', suffix = '', decimals = 0, className = '' }) {
  const { ref, display } = useCountUp(value, { decimals })
  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}
