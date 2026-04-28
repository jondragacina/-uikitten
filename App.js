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

             <Card style={styles.card}>
  <Text category='h6' style={styles.sectionTitle}>
    5. Modal i thjeshtë
  </Text>

  <Button onPress={() => setModalVisible(!modalVisible)}>
    {modalVisible ? 'Mbyll Modal' : 'Hap Modal'}
  </Button>

  {modalVisible && (
    <View style={styles.fakeModal}>
      <Text category='h6' style={styles.spaceBottom}>
        Kjo është një modal i thjeshtë
      </Text>

      <Text style={styles.spaceBottom}>
        Kjo mënyrë është më stabile në këtë shembull
      </Text>

      <Button size='small' onPress={() => setModalVisible(false)}>
        Mbylle
      </Button>
    </View>  
  )}
</Card>

<Card style={styles.card}>
  <Text category='h6' style={styles.sectionTitle}>
    6.Progres Bar
  </Text>

  <Text>Progresi i kursit: {progress}%</Text>

<View style={styles.progressContainer}>
  <View style={[styles.progressFill, { width: `${progress}%` }]}></View>
</View>


<View style={{marginTop: 12}}>
  <Button
  size='small'
  onPress={() => setProgress(prev => Math.min(prev + 10, 100))}
  >
    Rrit Progresin

  </Button>

</View>
</Card>

<Card style={styles.card}>
  <Text category='h6' style={styles.sectionTitle}>
    7. Lista e studentëve
  </Text>

  <List
  data={students}
  renderItem={renderStudentItem}
  style={{maxHeight: 220}}>

  </List>
</Card>


<Card style={styles.card}>
  <Text category='h6' style={styles.sectionTitle}>
    8. Data preview
  </Text>


  <Text>Emri: {name || '-'}</Text>
  <Text>Email: {email || '-'}</Text>
  <Text>Termat: {accepted ? 'Pranuar' : 'Nuk eshte pranuar'}</Text>
  <Text>Kursi: {selectCourse}</Text>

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

  button: {
    marginBottom: 10,
  },


  fakeModal: {
    marginTop: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',

  },

  progressContainer: {
    height: 12,
    backgroundColor: '#eee',
    borderRadius: 6,
    overflow: 'hidden',
    marginTop: 10,
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 6,
  },
});