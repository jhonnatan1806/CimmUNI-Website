import React from 'react'
import { Image } from '@chakra-ui/react'

const countries = {
  ar: '/svg/ar.svg',
  br: '/svg/br.svg',
  cl: '/svg/cl.svg',
  cn: '/svg/cn.svg',
  cr: '/svg/cr.svg',
  es: '/svg/es.svg',
  fr: '/svg/fr.svg',
  it: '/svg/it.svg',
  mx: '/svg/mx.svg',
  pe: '/svg/pe.svg',
  us: '/svg/us.svg'
}

export default function Country({ country, ...props }) {
  if (!countries[country]) return null
  return <Image src={countries[country]} alt={country} {...props} />
}
