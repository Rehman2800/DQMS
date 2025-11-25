import Card from '@/app/(user)/Component/AvailableTokenCard.jsx'

export default function BasicCard() {
  return (
    <div className="container mx-auto mt-10 px-4 sm:px-6 md:px-10 lg:px-20">
      <h1 className="my-5 text-lg sm:text-xl md:text-2xl font-semibold text-gray-800">
        Tokens Available
      </h1>

      <div
        className=" grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5" >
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
