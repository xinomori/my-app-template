import { Button, Title, Container, Group } from '@mantine/core';
import { IconHome, IconUser, IconSettings } from '@tabler/icons-react';

function Home() {
  return (
    <Container size="md" py="xl">
      <Title order={1} mb="lg">
        Welcome to My App
      </Title>

      <Group mt="md">
        <Button leftSection={<IconHome size={20} />} color="blue">
          Home
        </Button>

        <Button leftSection={<IconUser size={20} />} variant="outline">
          Profile
        </Button>

        <Button leftSection={<IconSettings size={20} />} variant="outline">
          Settings
        </Button>
      </Group>
    </Container>
  );
}

export default Home;
