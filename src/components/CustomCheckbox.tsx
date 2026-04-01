import Checkbox, { type CheckboxProps } from '@mui/material/Checkbox'

type CustomCheckboxProps = CheckboxProps

export default function CustomCheckbox({
  color = 'primary',
  size = 'medium',
  ...props
}: CustomCheckboxProps) {
  return <Checkbox color={color} size={size} {...props} />
}
