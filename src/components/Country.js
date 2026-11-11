import React from 'react'
import { Image } from '@chakra-ui/react'

const countries = {
  ar: '/svg/ar.svg',
  br: '/svg/br.svg',
  cl: '/svg/cl.svg',
  cr: '/svg/cr.svg',
  es: '/svg/es.svg',
  it: '/svg/it.svg',
  mx: '/svg/mx.svg',
  pe: '/svg/pe.svg'
}

export default function Country({ country, ...props }) {
  if (!countries[country]) return null
  return <Image src={countries[country]} alt={country} {...props} />
}
