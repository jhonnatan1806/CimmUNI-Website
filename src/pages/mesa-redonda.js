import Head from 'next/head'
import { Box, Flex, Heading, Image, Text } from '@chakra-ui/react'
import mesa from '@/data/mesaredonda.json'

// Página pensada para la pantalla de la entrada del auditorio:
// ocupa toda la pantalla, sin menú, con letra grande.
export default function MesaRedonda() {
  return (
    <>
      <Head>
        <title>Mesa redonda | CIMM-UNI 2026</title>
      </Head>
      <Flex
        as='main'
        minH='100vh'
        w='full'
        bgGradient='radial(circle at 30% 20%, #9b1308, brand.100 45%, brand.200)'
        color='white'
        alignItems='center'
        justifyContent='center'
        flexDir={['column', 'column', 'row']}
        gap={['6', '6', '10']}
        p={['4', '6', '10']}
      >
        <Image
          src={mesa.imagen}
          alt={`Afiche de la mesa redonda: ${mesa.titulo}`}
          maxH={['60vh', '60vh', '92vh']}
          rounded='lg'
          shadow='dark-lg'
          borderWidth='3px'
          borderColor='#d4a537'
        />
        <Flex flexDir='column' gap={['4', '5', '6']} maxW='900px'>
          <Text
            fontSize={['md', 'lg', '2xl']}
            fontWeight='bold'
            letterSpacing='widest'
            textTransform='uppercase'
            color='#f5d27a'
          >
            CIMM-UNI 2026 · Mesa redonda
          </Text>
          <Heading as='h1' fontSize={['3xl', '4xl', '5xl', '6xl']} lineHeight='1.1'>
            «{mesa.titulo}»
          </Heading>
          <Box
            bg='whiteAlpha.200'
            borderLeftWidth='6px'
            borderColor='#d4a537'
            px={5}
            py={3}
            rounded='md'
          >
            <Text fontSize={['xl', '2xl', '4xl']} fontWeight='bold'>
              {mesa.fecha}
            </Text>
            <Text fontSize={['2xl', '3xl', '5xl']} fontWeight='extrabold' color='#f5d27a'>
              {mesa.hora}
            </Text>
            <Text fontSize={['md', 'lg', '2xl']}>{mesa.lugar}</Text>
          </Box>
          <Box>
            <Text
              fontSize={['md', 'lg', 'xl']}
              textTransform='uppercase'
              letterSpacing='wider'
              opacity={0.85}
              mb={2}
            >
              Panelistas
            </Text>
            <Flex wrap='wrap' gap={3}>
              {mesa.panelistas.map((nombre) => (
                <Box
                  key={nombre}
                  bg='white'
                  color='brand.100'
                  px={4}
                  py={2}
                  rounded='md'
                  fontWeight='bold'
                  fontSize={['lg', 'xl', '3xl']}
                >
                  {nombre}
                </Box>
              ))}
            </Flex>
          </Box>
          <Box>
            <Text
              fontSize={['md', 'lg', 'xl']}
              textTransform='uppercase'
              letterSpacing='wider'
              opacity={0.85}
            >
              Moderador
            </Text>
            <Text fontSize={['xl', '2xl', '4xl']} fontWeight='bold'>
              {mesa.moderador}
            </Text>
          </Box>
        </Flex>
      </Flex>
    </>
  )
}
