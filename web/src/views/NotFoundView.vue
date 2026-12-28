<template>
  <v-empty-state
    icon="mdi-map-marker-question"
    headline="404"
    title="Pagina nu există"
    text="Adresa este greșită sau pagina a fost mutată."
  >
    <template #actions>
      <v-btn to="/" color="primary">Înapoi la evenimente</v-btn>
    </template>
  </v-empty-state>
</template>
