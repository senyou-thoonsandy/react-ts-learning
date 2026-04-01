import { type ReactNode } from 'react'
import Button, { type ButtonProps } from '@mui/material/Button'

type CustomButtonProps = {
  value?: ReactNode
} & Pick<ButtonProps, 'variant' | 'color' | 'type' | 'name' | 'onClick'>

export default function CustomButton({
  variant = 'contained',
  color = 'primary',
  type = 'button',
  name,
  value,
  onClick,
}: CustomButtonProps) {
  return (
    <Button
      variant={variant}
      color={color}
      type={type}
      name={name}
      onClick={onClick}
    >
      {value}
    </Button>
  )
}
