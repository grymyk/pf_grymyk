import Card from './Card.js'

const FEATURED_IDS = ["1", "8", "11", "13"];

export default function WorkCardListHome({ data }) {
  const featured = data
    ? FEATURED_IDS
        .map(id => data.find(item => item.id === id))
        .filter(Boolean)
    : [];

  return (
    <>
      <div className="grid md:grid-cols-2 gap-8 lg:mt-8 pb-40 text-center">
        {featured.map(({ tools, id, link, imgUrl, title, category, description }) => (
          <Card
            tools = { tools }
            key = { id }
            link = { link }
            imgUrl = { imgUrl }
            title = { title }
            category = { category }
            description = { description }
          />
        ))}
      </div>
    </>
  );
}
