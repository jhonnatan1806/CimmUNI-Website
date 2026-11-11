import { Layout } from '@/components/Layout'
import { Flex, Grid, GridItem, Heading, Link, VStack } from '@chakra-ui/react'
import CardExpositor from '@/components/CardExpositor'
import data from '@/data/expositores.json'

const secciones = [
  { id: 'plenarias', titulo: 'Plenarias' },
  { id: 'conferencias', titulo: 'Conferencias' },
  { id: 'comunicaciones', titulo: 'Comunicaciones' },
  { id: 'minicursos', titulo: 'Minicursos' }
]

export default function Expositores({ grupos }) {
  return (
    <>
      <Layout>
        <VStack align='stretch' spacing={10}>
          <Flex flexDir='column' gap={4}>
            <Heading as='h1'>Expositores</Heading>
            <Flex gap={2} wrap='wrap'>
              {secciones.map(({ id, titulo }) => (
                <Link
                  key={id}
                  href={`#${id}`}
                  bg='brand.300'
                  color='brand.100'
                  fontWeight='bold'
                  px={4}
                  py={1}
                  rounded='full'
                  _hover={{ bg: 'brand.100', color: 'white', textDecoration: 'none' }}
                >
                  {titulo}
                </Link>
              ))}
            </Flex>
          </Flex>
          {secciones.map(({ id, titulo }) => (
            <Flex key={id} id={id} flexDir='column' gap={4} scrollMarginTop={24}>
              <Heading as='h2' size='lg'>
                {titulo}
              </Heading>
              <Grid
                templateColumns={[
                  'repeat(1, 1fr)',
                  'repeat(2, 1fr)',
                  'repeat(3, 1fr)'
                ]}
                gap={4}
              >
                {grupos[id].map((item) => (
                  <GridItem key={item.name}>
                    <CardExpositor data={item} />
                  </GridItem>
                ))}
              </Grid>
            </Flex>
          ))}
        </VStack>
      </Layout>
    </>
  )
}

export async function getStaticProps() {
  const porNombre = (a, b) =>
    a.name.localeCompare(b.name, 'es', { sensitivity: 'base' })

  const grupos = Object.fromEntries(
    secciones.map(({ id }) => [id, [...(data[id] || [])].sort(porNombre)])
  )

  return {
    props: {
      grupos
    }
  }
}
