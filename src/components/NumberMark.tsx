export default function NumberMark({ value }: { value: string }) {
  return (
    <div className="mt-4">
      <div className="text-[13px] leading-none tracking-[0.08em] text-accent">{value}</div>
      <div className="mt-2 h-px w-7 bg-accent" />
    </div>
  )
}
