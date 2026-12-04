import { LayoutSimple } from '@/components/Layout'
import { Flex, Heading, Image, Link, Text } from '@chakra-ui/react'

export default function Home() {
  return (
    <>
      <LayoutSimple>
        <Flex flexDir={['column', 'row']} gap={4}>
          <Flex flexDir='column' gap={4}>
            <Heading as='h1'>Resumen</Heading>
            <Text textAlign='justify'>
              El Congreso Internacional Multidisciplinario de Matemática
              (CIMM-UNI) es un evento científico organizado por la&nbsp;
              <Link
                isExternal
                color='brand.100'
                href='https://matematica-fc.netlify.app/'
                target='_blank'
              >
                <strong>Escuela Profesional de Matemática</strong>
              </Link>
              &nbsp;de la Facultad de Ciencias de la UNI, que se viene
              desarrollando periódicamente desde el año 2020. Este congreso Inició
              como una actividad interna fomentando la participación de los
              diversos grupos de investigación de la Escuela de Matemática de la
              FC-UNI. Durante este breve tiempo este congreso ha logrado tener
              un reconocimiento importante por otros grupos e investigadores
              externos de áreas diversas de la Matemática.
            </Text>
            <Text textAlign='justify'>
              En esta sexta edición, que será de manera presencial, se
              presentarán múltiples temas de la Matemática dentro de las áreas
              de álgebra, optimización, análisis numérico, investigación de
              operaciones, sistemas dinámicos, entre otras.
            </Text>
            <Flex gap={4} wrap='wrap'>
              <Link
                href='/registro'
                bg='brand.100'
                color='white'
                width='fit-content'
                rounded='md'
                _hover={{ bg: 'brand.200', textDecoration: 'none' }}
                px={4}
                py={2}
              >
                Registrate Ahora
              </Link>
              <Link
                href='/registro?tab=ponencias'
                bg='brand.100'
                color='white'
                width='fit-content'
                rounded='md'
                _hover={{ bg: 'brand.200', textDecoration: 'none' }}
                px={4}
                py={2}
              >
                Envío de Ponencias
              </Link>
              <Link
                href='/cronograma'
                bg='brand.100'
                color='white'
                width='fit-content'
                rounded='md'
                _hover={{ bg: 'brand.200', textDecoration: 'none' }}
                px={4}
                py={2}
              >
                Ver Horario
              </Link>
              <Link
                href='/brochure'
                bg='brand.100'
                color='white'
                width='fit-content'
                rounded='md'
                _hover={{ bg: 'brand.200', textDecoration: 'none' }}
                px={4}
                py={2}
              >
                Ver Brochure
              </Link>
            </Flex>
            <Flex flexDir='column' gap={4} mt={8}>
              <Heading as='h2'>Patrocinan</Heading>
              <Flex flexDir={['column', 'row']} wrap='wrap' justifyContent='center' alignItems='center' gap={4} px={2}>
                <Link href='https://imca.edu.pe/' isExternal target='_blank'>
                  <Image
                    src='/images/logo_IMCA.png'
                    alt='logo imca'
                    rounded='md'
                    shadow='md'
                    bg='white'
                    height={[14, 24]}
                    p={2}
                  />
                </Link>
                <Link href='https://vra.uni.edu.pe/' isExternal target='_blank'>
                  <Image
                    src='/images/logo_uni.webp'
                    alt='logo uni'
                    rounded='md'
                    shadow='md'
                    bg='white'
                    height={[14, 24]}
                    p={2}
                  />
                </Link>
                <Link href='https://www.cepre.uni.edu.pe/' isExternal target='_blank'>
                  <Image
                    src='/images/logo_cepreuni.png'
                    alt='logo cepreuni'
                    rounded='md'
                    shadow='md'
                    bg='white'
                    height={[14, 24]}
                    p={2}
                  />
                </Link>
              </Flex>
            </Flex>
          </Flex>
          <Image
            src='/images/flyer_cimm_2026.jpeg'
            alt='Flyer VI CIMM-UNI 2026'
            rounded='md'
            shadow='md'
            width={['100%', '50%']}
          />
        </Flex>
      </LayoutSimple>
    </>
  )
}
