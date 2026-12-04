import { Box, Flex, Heading, Link, Text, VStack } from '@chakra-ui/react'
import { Layout } from '@/components/Layout'

const PDF_BROCHURE = '/docs/brochure-cimm-uni-2026.pdf'

const contenido = [
  'Bienvenida e información general del congreso',
  'Horario de actividades',
  'Lista de ponentes: plenarias, minicursos, conferencias y comunicaciones',
  'Resúmenes de todas las ponencias'
]

const BotonPDF = ({ children, ...props }) => (
  <Link
    href={PDF_BROCHURE}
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

export default function Brochure() {
  return (
    <>
      <Layout>
        <VStack align='stretch' spacing={10}>
          <Flex flexDir='column' gap={4}>
            <Heading as='h1'>Brochure</Heading>
            <Text>
              Brochure oficial del VI Congreso Internacional Multidisciplinario
              de Matemática CIMM-UNI 2026. Incluye:
            </Text>
            <Box as='ul' pl={6}>
              {contenido.map((item) => (
                <Text as='li' key={item}>
                  {item}
                </Text>
              ))}
            </Box>
            <Flex gap={4} wrap='wrap'>
              <BotonPDF isExternal target='_blank'>
                Ver brochure en PDF
              </BotonPDF>
              <BotonPDF download='Brochure CIMM-UNI 2026.pdf'>
                Descargar PDF
              </BotonPDF>
            </Flex>
          </Flex>

          <Flex id='brochure-pdf' flexDir='column' gap={4} scrollMarginTop={24}>
            <Box
              as='iframe'
              src={PDF_BROCHURE}
              title='Brochure CIMM-UNI 2026'
              w='full'
              h={['70vh', '90vh']}
              rounded='md'
              shadow='md'
              border='none'
            />
            <Text fontSize='sm' color='gray.600'>
              ¿No se visualiza el documento?&nbsp;
              <Link href={PDF_BROCHURE} isExternal color='brand.100' fontWeight='bold'>
                Ábrelo en una nueva pestaña
              </Link>
              .
            </Text>
          </Flex>
        </VStack>
      </Layout>
    </>
  )
}
