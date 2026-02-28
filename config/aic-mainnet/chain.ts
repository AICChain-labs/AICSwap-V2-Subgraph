import { Address, BigDecimal, BigInt } from '@graphprotocol/graph-ts/index'

export const FACTORY_ADDRESS = '0xb9b001b11c9365A6f440adccFeCF345aEa724881'

// AIC chain wrapped native token (WETH9 replacement)
const WAIC = '0x4bdC4C23c0D9bdceefe9AaB8d946DA16b75E03Fb'.toLowerCase()
const USDI = '0xD359Ebfa22d6caFe8Ff49b9e45859F688243CdAC'.toLowerCase()

// Extra deployment constants (currently not consumed by mappings)
export const FACTORY_INIT_CODE_HASH = '24d843439afe907396c8c562d5ddb89ab39f9a8284feefd1ff4aa768f50110d3'
export const ROUTER_ADDRESS = '0x773fa2F87c4831607B57926C9c1E8727252c31B2'
export const MULTICALL_ADDRESS = '0x3E1c72dabc3286CF79b40b945b889d294515d104'

export const REFERENCE_TOKEN = WAIC

const AIC_USDI_PAIR = '0x63b873505E355A495CeCD6f7E1eD471Bdcf60221'.toLowerCase()
export const STABLE_TOKEN_PAIRS = [AIC_USDI_PAIR]

// token where amounts should contribute to tracked volume and liquidity
export const WHITELIST: string[] = [WAIC, USDI]

export const STABLECOINS = [USDI]

// minimum liquidity required to count towards tracked volume for pairs with small # of LPs
export const MINIMUM_USD_THRESHOLD_NEW_PAIRS = BigDecimal.fromString('10000')

// minimum liquidity for price to get tracked
export const MINIMUM_LIQUIDITY_THRESHOLD_ETH = BigDecimal.fromString('1000')

export class TokenDefinition {
  address: Address
  symbol: string
  name: string
  decimals: BigInt
}

export const STATIC_TOKEN_DEFINITIONS: TokenDefinition[] = []

export const SKIP_TOTAL_SUPPLY: string[] = []
