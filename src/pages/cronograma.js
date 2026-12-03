import {
  Badge,
  Box,
  Card,
  CardBody,
  Flex,
  Grid,
  GridItem,
  Heading,
  Image,
  Link,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  VStack
} from '@chakra-ui/react'
import { Layout } from '@/components/Layout'
import schedule from '@/data/horarios.json'
import expositores from '@/data/expositores.json'
import lines from '@/data/lineasinv.json'

const PDF_HORARIO = '/docs/horario-cimm-uni-2026.pdf'

const tipos = [
  { prefijo: 'Com', nombre: 'Comunicación', color: 'green' },
  { prefijo: 'CM', nombre: 'Conferencia', color: 'blue' },
  { prefijo: 'CT', nombre: 'Conferencia', color: 'blue' },
  { prefijo: 'P', nombre: 'Plenaria', color: 'red' },
  { prefijo: 'M', nombre: 'Minicurso', color: 'purple' }
]

const leyenda = [
  { codigo: 'P', nombre: 'Plenaria', color: 'red' },
  { codigo: 'CM / CT', nombre: 'Conferencia', color: 'blue' },
  { codigo: 'Com', nombre: 'Comunicación', color: 'green' },
  { codigo: 'M', nombre: 'Minicurso', color: 'purple' }
]

const tipoDe = (codigo) =>
  tipos.find(({ prefijo }) => codigo.startsWith(prefijo)) || tipos[0]

const BotonPDF = ({ children, ...props }) => (
  <Link
    href={PDF_HORARIO}
    bg='brand.100'
    color='white'
    width='fit-content'
    rounded='md'
    _hover={{ bg: 'brand.200', textDecoration: 'none' }}
    px={4}
    py={2}
    {...props}
  >
    {children}
  </Link>
)

const Sesion = ({ sesion }) => {
  const tipo = tipoDe(sesion.codigo)
  return (
    <Flex gap={3} alignItems='flex-start'>
      <Badge colorScheme={tipo.color} minW='52px' textAlign='center' mt='2px'>
        {sesion.codigo}
      </Badge>
      <Box>
        <Text fontWeight='bold' color='brand.100'>
          {sesion.nombre}
          <Text as='span' fontWeight='normal' fontSize='xs' color='gray.500'>
            &nbsp;· {tipo.nombre}
          </Text>
        </Text>
        {sesion.titulo && (
          <Text fontSize='sm' fontStyle='italic'>
            “{sesion.titulo}”
          </Text>
        )}
        {sesion.institucion && (
          <Text fontSize='xs' color='gray.600'>
            {sesion.institucion}
          </Text>
        )}
      </Box>
    </Flex>
  )
}

const Bloque = ({ bloque }) => (
  <Flex
    flexDir={['column', 'row']}
    gap={[1, 4]}
    py={3}
    borderBottomWidth='1px'
    borderColor='gray.200'
    _last={{ borderBottomWidth: 0 }}
  >
    <Text
      fontWeight='bold'
      fontSize='sm'
      minW='120px'
      color='gray.700'
      whiteSpace='nowrap'
    >
      {bloque.hora}
    </Text>
    {bloque.evento
      ? (
        <Text color='orange.500' fontWeight='bold'>
          {bloque.evento}
          {bloque.detalle && ` · ${bloque.detalle}`}
        </Text>
        )
      : (
        <VStack align='stretch' spacing={3} flexGrow={1}>
          {bloque.sesiones.map((sesion) => (
            <Sesion key={sesion.codigo} sesion={sesion} />
          ))}
        </VStack>
        )}
  </Flex>
)

export default function Cronograma({ dias, lineasinv }) {
  return (
    <>
      <Layout>
        <VStack align='stretch' spacing={10}>
          <Flex flexDir='column' gap={4}>
            <Heading as='h1'>Horario</Heading>
            <Text>
              Programa de ponencias del CIMM-UNI 2026. Consulta el detalle por
              día o descarga el horario completo en PDF.
            </Text>
            <Flex gap={4} wrap='wrap'>
              <BotonPDF isExternal target='_blank'>
                Ver horario en PDF
              </BotonPDF>
              <BotonPDF download='Horario CIMM-UNI 2026.pdf'>
                Descargar PDF
              </BotonPDF>
            </Flex>
            <Flex gap={4} wrap='wrap' fontSize='sm'>
              {leyenda.map(({ codigo, nombre, color }) => (
                <Flex key={codigo} gap={2} alignItems='center'>
                  <Badge colorScheme={color}>{codigo}</Badge>
                  <Text>{nombre}</Text>
                </Flex>
              ))}
            </Flex>
          </Flex>

          <Flex id='programa' flexDir='column' gap={4} scrollMarginTop={24}>
            <Heading as='h2' size='lg'>
              Programa por día
            </Heading>
            <Card>
              <CardBody>
                <Tabs variant='soft-rounded' isLazy={false}>
                  <TabList flexWrap='wrap' gap={2}>
                    {dias.map(({ id, dia }) => (
                      <Tab
                        key={id}
                        color='brand.100'
                        _selected={{ bg: 'brand.100', color: 'white' }}
                      >
                        {dia}
                      </Tab>
                    ))}
                  </TabList>
                  <TabPanels>
                    {dias.map(({ id, bloques }) => (
                      <TabPanel key={id} px={0}>
                        {bloques.map((bloque) => (
                          <Bloque key={bloque.hora} bloque={bloque} />
                        ))}
                      </TabPanel>
                    ))}
                  </TabPanels>
                </Tabs>
              </CardBody>
            </Card>
          </Flex>

          <Flex id='horario-pdf' flexDir='column' gap={4} scrollMarginTop={24}>
            <Heading as='h2' size='lg'>
              Horario en PDF
            </Heading>
            <Box
              as='iframe'
              src={PDF_HORARIO}
              title='Horario CIMM-UNI 2026'
              w='full'
              h={['60vh', '90vh']}
              rounded='md'
              shadow='md'
              border='none'
            />
            <Text fontSize='sm' color='gray.600'>
              ¿No se visualiza el documento?&nbsp;
              <Link href={PDF_HORARIO} isExternal color='brand.100' fontWeight='bold'>
                Ábrelo en una nueva pestaña
              </Link>
              .
            </Text>
          </Flex>

          <Flex flexDir='column' gap={4}>
            <Heading as='h2' size='lg'>
              Líneas de Investigación
            </Heading>
            <Grid
              templateColumns={[
                'repeat(1, 1fr)',
                'repeat(2, 1fr)',
                'repeat(3, 1fr)'
              ]}
              gap={4}
            >
              {lineasinv.map((item, index) => (
                <GridItem key={index} m={2}>
                  <Card userSelect='none'>
                    <CardBody
                      display='flex'
                      flexDir='column'
                      justifyContent='center'
                      gap={4}
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        height={300}
                        rounded='md'
                      />
                      <Heading as='h3' size='xs' textAlign='center' noOfLines={1}>
                        {item.name}
                      </Heading>
                    </CardBody>
                  </Card>
                </GridItem>
              ))}
            </Grid>
          </Flex>
        </VStack>
      </Layout>
    </>
  )
}

export async function getStaticProps() {
  const porNombre = Object.fromEntries(
    Object.values(expositores)
      .flat()
      .map((e) => [e.name, e])
  )

  const dias = schedule.map((dia) => ({
    ...dia,
    bloques: dia.bloques.map((bloque) =>
      bloque.sesiones
        ? {
            ...bloque,
            sesiones: bloque.sesiones.map((sesion) => {
              const expositor = porNombre[sesion.nombre]
              return {
                ...sesion,
                titulo: expositor?.title ?? null,
                institucion: expositor?.institution ?? null
              }
            })
          }
        : bloque
    )
  }))

  return {
    props: {
      dias,
      lineasinv: lines
    }
  }
}
