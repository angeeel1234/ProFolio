import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
  TextInput,
  useWindowDimensions,
  Linking,
} from 'react-native';

const projects = [
  {
    id: '1',
    name: 'Morales Tech Solutions',
    description: 'Proyecto de servicios tecnológicos y desarrollo web.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900',
    url: 'https://github.com/angeeel1234/ProFolio',
  },
  {
  id: '2',
  name: 'Karate Do & Kickboxing',
  description: 'Escuela de artes marciales dedicada a la enseñanza del Karate Do y Kickboxing, promoviendo la disciplina, el respeto, la defensa personal y el acondicionamiento físico. Fundador e instructor: Ángel Manuel Morales Villagrana.',
  technologies: [
    'Karate Do',
    'Kickboxing',
    'Defensa personal',
    'Acondicionamiento físico'
  ],
  image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=900',
  url: 'https://github.com/angeeel1234/ProFolio',
},
  {
    id: '4',
    name: 'Portfolio App',
    description: 'Aplicación desarrollada durante el curso de desarrollo móvil.',
    technologies: ['React Native', 'TypeScript'],
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900',
    url: 'https://github.com/angeeel1234/ProFolio',
  },
];

export default function App() {

  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [search, setSearch] = useState('');

  const { width, height } = useWindowDimensions();

  // Adaptación automática según el dispositivo
  const isMobile = width < 700;
  const isWide = width >= 700 || (width > height && width >= 600);

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase().trim())
  );

  return (
    <View style={styles.container}>

      <StatusBar
        barStyle="light-content"
        backgroundColor="#1b2857"
      />

      {/* ENCABEZADO */}

      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.logo}>ProFolio</Text>

          <Text style={styles.subtitle}>
            Mi portafolio de proyectos
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {selectedProject ? (

          /* DETALLES DEL PROYECTO */

          <View style={styles.content}>

            <TouchableOpacity onPress={() => setSelectedProject(null)}>
              <Text style={styles.back}>← Volver</Text>
            </TouchableOpacity>

            <Image
              source={{ uri: selectedProject.image }}
              style={[
                styles.detailImage,
                { height: isWide ? 380 : 230 }
              ]}
            />

            <Text style={styles.projectTitle}>
              {selectedProject.name}
            </Text>

            <Text style={styles.description}>
              {selectedProject.description}
            </Text>

            <Text style={styles.sectionTitle}>
  Disciplinas y formación
</Text>

            <View style={styles.tags}>
              {selectedProject.technologies.map((tech: string) => (
                <Text key={tech} style={styles.tag}>
                  {tech}
                </Text>
              ))}
            </View>

            <TouchableOpacity
              style={styles.repoButton}
              onPress={() => Linking.openURL(selectedProject.url)}
            >
              <Text style={styles.repoText}>
                Ver repositorio →
              </Text>
            </TouchableOpacity>

          </View>

        ) : (

          /* LISTA DE PROYECTOS */

          <View style={styles.content}>

            <Text style={styles.sectionTitle}>
              Mis proyectos
            </Text>

            {/* BUSCADOR */}

            <TextInput
              style={styles.searchInput}
              placeholder="Buscar proyecto..."
              placeholderTextColor="#94a3b8"
              value={search}
              onChangeText={setSearch}
            />

            {search.length > 0 && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={() => setSearch('')}
              >
                <Text style={styles.clearText}>
                  Limpiar búsqueda
                </Text>
              </TouchableOpacity>
            )}

            {/* TARJETAS */}

            <View
              style={[
                styles.projectList,
                {
                  flexDirection: isWide ? 'row' : 'column',
                }
              ]}
            >

              {filteredProjects.length > 0 ? (

                filteredProjects.map((project) => (

                  <TouchableOpacity
                    key={project.id}
                    style={[
                      styles.card,
                      {
                        width: isWide ? '48%' : '100%',
                      }
                    ]}
                    onPress={() => setSelectedProject(project)}
                  >

                    <Image
                      source={{ uri: project.image }}
                      style={[
                        styles.projectImage,
                        {
                          height: isWide ? 260 : 220,
                        }
                      ]}
                    />

                    <View style={styles.cardContent}>

                      <Text style={styles.projectTitle}>
                        {project.name}
                      </Text>

                      <Text style={styles.description}>
                        {project.description}
                      </Text>

                      <Text style={styles.link}>
                        Ver detalles →
                      </Text>

                    </View>

                  </TouchableOpacity>

                ))

              ) : (

                <Text style={styles.noResults}>
                  No se encontraron proyectos.
                </Text>

              )}

            </View>

            {/* HABILIDADES */}

            <Text style={styles.sectionTitle}>
              Mis habilidades
            </Text>

            <View style={styles.tags}>
              {[
                'React Native',
                'TypeScript',
                'JavaScript',
                'HTML',
                'CSS',
                'Desarrollo web'
              ].map((skill) => (
                <Text key={skill} style={styles.tag}>
                  {skill}
                </Text>
              ))}
            </View>

          </View>

        )}

        {/* PIE DE PÁGINA */}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            ProFolio © 2026 | Mi portafolio de proyectos
          </Text>
        </View>

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#101827',
  },

  scrollContent: {
    flexGrow: 1,
  },

  header: {
    backgroundColor: '#1b2857',
    paddingTop: 55,
    paddingHorizontal: 25,
    paddingBottom: 40,
  },

  headerContent: {
    width: '100%',
    maxWidth: 1400,
    alignSelf: 'center',
  },

  logo: {
    color: '#fff',
    fontSize: 42,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#cbd5e1',
    fontSize: 19,
    marginTop: 10,
  },

  content: {
    width: '100%',
    maxWidth: 1400,
    alignSelf: 'center',
    paddingHorizontal: 25,
    paddingVertical: 30,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 29,
    fontWeight: 'bold',
    marginBottom: 25,
    marginTop: 20,
  },

  searchInput: {
    backgroundColor: '#202c40',
    color: '#fff',
    padding: 17,
    borderRadius: 12,
    fontSize: 17,
    marginBottom: 12,
    width: '100%',
  },

  clearButton: {
    alignSelf: 'flex-end',
    padding: 10,
  },

  clearText: {
    color: '#60a5fa',
    fontSize: 16,
  },

  projectList: {
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 20,
  },

  card: {
    backgroundColor: '#202c40',
    borderRadius: 25,
    overflow: 'hidden',
    marginBottom: 15,
  },

  projectImage: {
    width: '100%',
    resizeMode: 'cover',
  },

  cardContent: {
    padding: 25,
  },

  projectTitle: {
    color: '#fff',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  description: {
    color: '#cbd5e1',
    fontSize: 17,
    lineHeight: 25,
    marginBottom: 20,
  },

  link: {
    color: '#60a5fa',
    fontSize: 19,
    fontWeight: 'bold',
  },

  back: {
    color: '#60a5fa',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 30,
  },

  detailImage: {
    width: '100%',
    borderRadius: 22,
    marginBottom: 30,
    resizeMode: 'cover',
  },

  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 25,
  },

  tag: {
    backgroundColor: '#2454d5',
    color: '#fff',
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
  },

  repoButton: {
    backgroundColor: '#2454d5',
    padding: 17,
    borderRadius: 12,
    marginTop: 25,
  },

  repoText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 17,
  },

  noResults: {
    color: '#fff',
    fontSize: 18,
    padding: 20,
  },

  footer: {
    padding: 30,
    alignItems: 'center',
    backgroundColor: '#1b2857',
    marginTop: 25,
  },

  footerText: {
    color: '#cbd5e1',
    fontSize: 14,
    textAlign: 'center',
  },

});