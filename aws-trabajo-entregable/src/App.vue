<script setup lang="ts">
import Avatar from './components/ui/avatar/Avatar.vue';
import AvatarFallback from './components/ui/avatar/AvatarFallback.vue';
import DropdownMenu from './components/ui/dropdown-menu/DropdownMenu.vue';
import Input from './components/ui/input/Input.vue';
import DropdownMenuTrigger from './components/ui/dropdown-menu/DropdownMenuTrigger.vue';
import AvatarImage from './components/ui/avatar/AvatarImage.vue';
import DropdownMenuContent from './components/ui/dropdown-menu/DropdownMenuContent.vue';
import DropdownMenuLabel from './components/ui/dropdown-menu/DropdownMenuLabel.vue';
import DropdownMenuSeparator from './components/ui/dropdown-menu/DropdownMenuSeparator.vue';
import DropdownMenuItem from './components/ui/dropdown-menu/DropdownMenuItem.vue';
import { Icon } from '@iconify/vue';

</script>

<template>
  <main>
    <nav class="h-16 border-b bg-muted/40 flex justify-between px-6 items-center">
      <form class="w-full max-w-96" action="">
       <Input class="w-full pl-8 bg-background" />
       <Icon icon="oui:search" class="text-red-400 size-6.5"/>
      </form>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Avatar class="w-8 h-8 rounded-full bg-amber-400">
            <AvatarImage src="https://www.ariabdul.com/assets/img/albums/ari-abdul-babydoll.jpg" alt=""/>
          <AvatarFallback >AH</AvatarFallback>
        </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Mi CUENTAaA!</DropdownMenuLabel>
          <DropdownMenuSeparator/>
          <DropdownMenuItem>Mi perfil</DropdownMenuItem>
          <DropdownMenuItem>Mi Compras</DropdownMenuItem>
          <DropdownMenuItem>Mi plan</DropdownMenuItem>
          <DropdownMenuItem>Mi yo</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
    <router-view></router-view>
  </main>
</template>

<style scoped>

</style>
