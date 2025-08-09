import axios from "axios"

export const getBurgers = async (category) => {
  const res = await axios.get('https://7247184569b84363.mokky.dev/burgers', {
    params: {
      category: category !== "Все" ? category : undefined,
    }
  })
  return res.data
}