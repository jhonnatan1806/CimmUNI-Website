import React from 'react'
import { Card, CardBody, Flex, Heading, Text } from '@chakra-ui/react'
import Country from './Country'

const CardExpositor = ({ data }) => {
  return (
    <Card h='full' borderTopWidth='4px' borderTopColor='brand.100'>
      <CardBody display='flex' flexDir='column' gap={2}>
        <Flex gap={2} alignItems='center'>
          <Heading as='h3' size='sm' flexGrow={1} color='brand.100'>
            {data.name}
          </Heading>
          {data.country && <Country country={data.country} w={6} flexShrink={0} />}
        </Flex>
        <Text fontSize='sm' color='gray.600'>
          {data.institution}
        </Text>
        {data.title && (
          <Text fontSize='sm' fontStyle='italic'>
            “{data.title}”
          </Text>
        )}
      </CardBody>
    </Card>
  )
}

export default CardExpositor
