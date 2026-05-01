import config from '@payload-config'
import Image from 'next/image.js'
import { getPayload } from 'payload'

export default async function Page() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'media',
    limit: 1,
  })
  const image = docs[0]
  const { blurhash, height, url, width } = image
  return (
    <>
      <Image
        alt={''}
        blurDataURL={blurhash}
        height={height}
        placeholder={'blur'}
        src={url}
        style={{
          width: '100%',
          height: '100%',
          aspectRatio: `${width} / ${height}`,
        }}
        width={width}
      />
      <div>
        <img src={blurhash} alt={'blurhash'} />
      </div>
    </>
  )
}
