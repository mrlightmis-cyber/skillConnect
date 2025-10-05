import ProviderCard from '../ProviderCard'

export default function ProviderCardExample() {
  return (
    <div className="max-w-md p-4">
      <ProviderCard
        id="1"
        name="Rajesh Kumar"
        category="Electrician"
        rating={4.8}
        reviews={124}
        hourlyRate={500}
        location="Delhi"
        availability="available"
        verified={true}
        tags={['Residential', 'Commercial']}
      />
    </div>
  )
}
