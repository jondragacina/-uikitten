import React, { useState } from 'react';
import * as eva from '@eva-design/eva';
import{
  ApplicationProvider,
  Layout,
  Text,
  Button,
  Card,
  CheckBox,
  Toggle,
  List,
  ListItem,
  Avatar,
  Input,
} from '@ui-kitten/components';
import {ScrollView, View, StyleSheet} from 'react-native';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [ name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [selectCourse, setSelectCourse] = useState("React Native");
  const [modalVisible, setModalVisible] = useState(false);
  const [progress, setProgress] = useState(60);

  const students = [
    {id: 1, name: 'Joni', course: 'React Native'},
    {id: 2, name: 'Eni', course: 'JavaScript'},
    {id: 3, name: 'Sara', course: 'Python'},
  ];


  const renderStudentItem = ({item}) => (
    <ListItem
      title={item.name}
      description={item.course}
      accessoryLeft={() => (
        <Avatar
        size='medium'
        source={{uri: 'https://placeimg.com/200/200/people' + item.id}}
        />
      )}>

    </ListItem>
  );

return (
  <ApplicationProvider {...eva} theme={darkMode ? eva.dark : eva.light}>
    <Layout style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text category='h4' style={styles.mainTitle}>
          UI Kitten Demo
        </Text>

        <Toggle
          checked={darkMode}
          onChange={setDarkMode}
          style={styles.speceBottom}
        >
          {darkMode ? 'Dark Mode' : 'Light Mode aktive'}
        </Toggle>





        <Card style={styles.card}>
          <Text category='h6' style={styles.sectionTitle}>1. Input Components</Text>

          <Input
          label='Emri'
          placeholder='Shkruani emrin tuaj'
          value={name}
          onChangeText={setName}
          style={styles.spaceBottom}
          
          >
          
          </Input>

          <Input
          label='Email'
          placeholder='Shkruani emailin tuaj'
          value={email}
          onChangeText={setEmail}
          style={styles.spaceBottom}
          >
          
          </Input>
          <Text appearance='hint'>
            Vlera e emrit: {name || 'Asgje ende'}

          </Text>
          </Card>

          <Card style={styles.card}>
            <Text category='h6' style={styles.sectionTitle}>2.CheckBox</Text>
            <CheckBox
            checked={accepted}
            onChange={setAccepted}
            style={styles.spaceBottom}
            >
              Pranoj termat dhe kushtet


            </CheckBox>

            <Text appearance='hint'>
              Statusi: {accepted ? 'Pranuar' : 'Nuk eshte pranuar'}
            </Text>
            </Card>


            <Card style={styles.card}>
              <Text category='h6' style={styles.sectionTitle}>3. Zgjidhja e kursit</Text>
              <Button
              
              style={styles.button}
              onPress={() => setSelectCourse('React Native')}
                >

                  React Native
              </Button>

              <Button
              style={styles.button}
              apperance="outline"
              onPress={() => setSelectCourse('JavaScript')}
                >

                  JavaScript
              </Button>


               <Button
              style={styles.button}
              status='success'
              apperance="outline"
              onPress={() => setSelectCourse('Python')}
                >

                  Python
              </Button>


              <Text appearance='hint' >Kursi i zgjedhur: {selectCourse}</Text>
              </Card>


              <Card style={styles.card}>
                <Text category='h6' style={styles.sectionTitle}>4. Buttons</Text>
                <View style={styles.buttonGroup}>
                  <Button
                  size='small'
                  style={styles.button}
                  onPress={() => alert('Buttoni i vogel u klikuar')}>
                    Small Button

                  </Button>

                  <Button
                  status='success'
                  style={styles.button}
                  onPress={() => alert('Success button')}>
                    Success Button

                  </Button>

                  <Button
                  status='danger'
                  apperance='outline'
                  style={styles.button}
                  onPress={() => alert('Outline Button')}>
                   Outline 

                  </Button>
                  </View>
              </Card>
      </ScrollView>
    </Layout>
  </ApplicationProvider>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },

  mainTitle: {
    textAlign: 'center', 
    marginBottom: 20,
    marginTop: 10,
  },
  card: {
    marginBottom: 16,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  speceBottom: {
    marginBottom: 12,
  },
  buttonGroup: {
    gap: 10,
  },
});