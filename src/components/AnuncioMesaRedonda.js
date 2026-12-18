import { Badge, Box, Flex, Heading, Image, Link, Text, Wrap, WrapItem } from '@chakra-ui/react'
import mesa from '@/data/mesaredonda.json'

const AnuncioMesaRedonda = () => {
  return (
    <Flex
      as='section'
      aria-label='Anuncio de la mesa redonda'
      flexDir={['column', 'row']}
      gap={6}
      p={[4, 6]}
      rounded='lg'
      shadow='lg'
      color='white'
      bgGradient='linear(to-br, brand.100, brand.200)'
      borderWidth='2px'
      borderColor='#d4a537'
      alignItems='center'
    >
      <Flex flexDir='column' gap={4} flex={1}>
        <Badge
          alignSelf='flex-start'
          bg='#d4a537'
          color='brand.200'
          fontSize='md'
          px={3}
          py={1}
          rounded='full'
        >
          Mesa redonda
        </Badge>
        <Heading as='h2' size={['lg', 'xl']} lineHeight='shorter'>
          «{mesa.titulo}»
        </Heading>
        <Text fontSize={['md', 'xl']} fontWeight='bold' color='#f5d27a'>
          {mesa.fecha} · {mesa.hora}
        </Text>
        <Text fontSize={['sm', 'md']}>{mesa.lugar}</Text>
        <Box>
          <Text fontSize='sm' textTransform='uppercase' letterSpacing='wider' opacity={0.85} mb={2}>
            Panelistas
          </Text>
          <Wrap spacing={2}>
            {mesa.panelistas.map((nombre) => (
              <WrapItem key={nombre}>
                <Box bg='whiteAlpha.200' px={3} py={1} rounded='md' fontWeight='semibold'>
                  {nombre}
                </Box>
              </WrapItem>
            ))}
          </Wrap>
        </Box>
        <Text>
          <Text as='span' fontSize='sm' textTransform='uppercase' letterSpacing='wider' opacity={0.85}>
            Moderador:&nbsp;
          </Text>
          <Text as='span' fontWeight='bold' fontSize='lg'>
            {mesa.moderador}
          </Text>
        </Text>
        <Link
          href='/mesa-redonda'
          alignSelf='flex-start'
          bg='white'
          color='brand.100'
          fontWeight='bold'
          rounded='md'
          px={4}
          py={2}
          _hover={{ bg: '#f5d27a', textDecoration: 'none' }}
        >
          Ver anuncio completo
        </Link>
      </Flex>
      <Link href='/mesa-redonda' flexShrink={0}>
        <Image
          src={mesa.imagen}
          alt={`Afiche de la mesa redonda: ${mesa.titulo}`}
          rounded='md'
          shadow='xl'
          maxH={['360px', '420px']}
        />
      </Link>
    </Flex>
  )
}

export default AnuncioMesaRedonda
