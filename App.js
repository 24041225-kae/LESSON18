import React,{useState,useEffect} from 'react';
import { FlatList, StatusBar, Text, TextInput, View, Image, StyleSheet} from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

let originalData = [];

const styles = StyleSheet.create({
  card:{flexDirection:'row',alignItems:'center',backgroundColor:'#fff',margin:10,padding:12,borderRadius:12,elevation:3,shadowColor:'#000',shadowOpacity:.1,shadowRadius:4,shadowOffset:{width:0,height:2}},
  name:{flex:1,fontSize:23,marginLeft:8},
  type:{fontSize:16,color:{color},marginRight:12},
  img:{width:120,height:120},
  search:{borderWidth:1,margin:10,padding:10,borderRadius:8,backgroundColor:'#f5f5f5',borderColor:'#ddd'}
});

const App = () => {
    const [myData, setMyData] = useState([]);
    useEffect(() => {
        fetch("https://pokemonwebservice.onrender.com/allpokemon")
            .then(res => res.json())
            .then(json => {
                setMyData(json);
                originalData = json;
            });
    },[])

    const FilterData = text => {
        const q = text.toLowerCase();
        if (!q) return setMyData(originalData);
        setMyData(originalData.filter(i => i.pokemon_name.toLowerCase().includes(q)));
    };

    const renderItem = ({item}) => (
        <View style={styles.card}>
            <Text style={styles.name}>{item.pokemon_name}</Text>
            <Text style={styles.type}>{item.pokemon_type}</Text>
            <Image source={{uri:item.pokemon_pic}} style={styles.img} resizeMode="contain"/>
        </View>
    );

    return (
        <View style={{flex:1,backgroundColor:'#fafafa'}}>
            <StatusBar/>
            <Text style={{margin:10,fontSize:16,fontWeight:'600'}}>Search:</Text>
            <FontAwesome6 name="cat" size={24} color="black"/>
            <TextInput style={styles.search} onChangeText={FilterData}/>
            <FlatList data={myData} renderItem={renderItem} keyExtractor={item=>item.idpokemon?.toString()}/>
        </View>
    );
}

export default App;