import { View, Text ,FlatList} from 'react-native'
import React from 'react'
import { useQuery, gql } from '@apollo/client';  // sadece bu

import ListItem from './src/screens/Pokemons/ListItem';

const POKEMONS_QUERY = gql`
{
  pokemons(first: 10) {
    id
    name
  }
}
`

const Pokemons = () => {
  const { error, loading, data } = useQuery(POKEMONS_QUERY);

  if (loading) return <Text>Loading...</Text>;
  if (error) return <Text>Error: {error.message}</Text>;

  return (
    <FlatList 
    data={data.pokemons} 
    renderItem={({item}) =>
    <ListItem item={item}/>}
    keyExtractor={item=>item.id}
    />
  )
}

export default Pokemons;
