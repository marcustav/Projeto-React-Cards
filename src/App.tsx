import './App.css';
import ProfileCard from './components/ProfileCard';

function App() {
  const profilesData = [
    {
      id: 1,
      imageUrl: 'https://avatars.githubusercontent.com/u/177367303?v=4',
      name: 'Marcus Pires',
      title: 'Estudante de Engenharia de Software',
      Github: 'https://github.com/marcustav'
    },

    {
      id: 2,
      imageUrl: 'https://avatars.githubusercontent.com/u/85763297?v=4',
      name: 'Nicollas Souza Rodrigues',
      title: 'Estudante de Engenharia de Software',
      Github: 'https://github.com/nicollasszr'
    },

    {
      id: 3,
      imageUrl: 'https://avatars.githubusercontent.com/u/121128172?v=4',
      name: 'Taylanne Castelo',
      title: 'Estudante de Ciências da Computação',
      Github: 'https://github.com/Taylanne02'
    }
  ];

  return (
    <div className="App">
      <h1>EQUIPE BUSCAMED</h1>
      <div className="profiles-container">
        {profilesData.map(profile => (
          <ProfileCard
            key={profile.id} //Cahve especial para o React otimizar a lista
            name={profile.name}
            title={profile.title}
            imageUrl={profile.imageUrl}
            Github={profile.Github}
          />
        ))}
      </div>
    </div>
  );
}

export default App
