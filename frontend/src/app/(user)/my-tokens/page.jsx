import Card from '@/app/(user)/Component/TokenCard.jsx'

export default function BasicCard() {
  return (
    <div className={'container mx-auto mt-10 px-20'}>
      <h1 className={'my-5'}>Tokens Booked (7)</h1>

      <div className={'grid grid-cols-4 gap-5'}>
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
      </div>
    </div>

  )
}
