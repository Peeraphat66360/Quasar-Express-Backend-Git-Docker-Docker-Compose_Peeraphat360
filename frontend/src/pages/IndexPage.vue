<template>
  <q-page class="flex flex-center">
    <div class="q-pa-md" style="max-width: 700px; width: 100%">
      
      <!-- Header -->
      <div class="text-h4 text-center text-primary q-mb-md">
        🚀 Full-Stack Demo App
      </div>
      <div class="text-subtitle1 text-center text-grey-7 q-mb-lg">
        Quasar + Express + Docker + Git
      </div>

      <!-- ปุ่มเรียก API -->
      <q-btn 
        color="primary" 
        icon="cloud_download"
        label="เรียกข้อมูลจาก Backend API" 
        @click="fetchData"
        class="full-width q-mb-md"
        size="lg"
        :loading="loading"
        :disable="loading"
      />

      <!-- แสดงข้อมูล -->
      <q-card v-if="apiData" class="q-mt-md">
        <q-card-section class="bg-primary text-white">
          <div class="text-h6">{{ apiData.message }}</div>
          <div class="text-caption">
            🕐 {{ new Date(apiData.timestamp).toLocaleString('th-TH') }}
          </div>
          <div class="text-caption">
            🌍 Environment: {{ apiData.environment }}
          </div>
        </q-card-section>

        <q-separator />

        <!-- Git Info -->
        <q-card-section>
          <div class="text-h6 text-positive q-mb-sm">
            📚 Git Information
          </div>
          <div class="text-body2 q-mb-xs">
            <strong>คำอธิบาย:</strong> {{ apiData.gitInfo?.description }}
          </div>
          <div class="text-body2 q-mb-xs">
            <strong>💡 เคล็ดลับ:</strong> {{ apiData.gitInfo?.tip }}
          </div>
          <div class="text-body2">
            <strong>✨ Best Practice:</strong> {{ apiData.gitInfo?.bestPractice }}
          </div>
        </q-card-section>

        <q-separator />

        <!-- Docker Info -->
        <q-card-section>
          <div class="text-h6 text-info q-mb-sm">
            🐳 Docker Information
          </div>
          <div class="text-body2 q-mb-xs">
            <strong>คำอธิบาย:</strong> {{ apiData.dockerInfo?.description }}
          </div>
          <div class="text-body2 q-mb-xs">
            <strong>💡 เคล็ดลับ:</strong> {{ apiData.dockerInfo?.tip }}
          </div>
          <div class="text-body2">
            <strong>✨ ข้อดี:</strong> {{ apiData.dockerInfo?.benefit }}
          </div>
        </q-card-section>
      </q-card>

      <!-- Error Message -->
      <q-banner 
        v-if="error" 
        class="bg-negative text-white q-mt-md"
        rounded
      >
        <template v-slot:avatar>
          <q-icon name="error" color="white" />
        </template>
        <div class="text-subtitle1">❌ เกิดข้อผิดพลาด</div>
        <div>{{ error }}</div>
        <div class="text-caption q-mt-sm">
          💡 กรุณาตรวจสอบว่า Backend ทำงานที่ {{ apiUrl }}
        </div>
      </q-banner>

      <!-- Loading State -->
      <div v-if="loading" class="text-center q-mt-md">
        <q-spinner-dots color="primary" size="50px" />
        <div class="text-grey-7 q-mt-sm">กำลังเรียกข้อมูล...</div>
      </div>

    </div>
  </q-page>
</template>

<script>
import { ref, computed } from 'vue';
import axios from 'axios';

export default {
  name: 'IndexPage',
  setup() {
    // ตัวแปร State
    const apiData = ref(null);
    const loading = ref(false);
    const error = ref(null);

    // อ่าน API URL จาก Environment Variable
    const apiUrl = computed(() => {
      return import.meta.env.VITE_API_URL || 'http://localhost:3000';
    });

    // ฟังก์ชันเรียก API
    const fetchData = async () => {
      loading.value = true;
      error.value = null;
      apiData.value = null;

      try {
        console.log('🔄 Calling API:', `${apiUrl.value}/api/demo`);
        
        const response = await axios.get(`${apiUrl.value}/api/demo`, {
          timeout: 5000 // timeout 5 วินาที
        });
        
        console.log('✅ API Response:', response.data);
        apiData.value = response.data;

      } catch (err) {
        console.error('❌ API Error:', err);
        
        if (err.code === 'ECONNABORTED') {
          error.value = 'หมดเวลารอ - Backend อาจไม่ทำงาน';
        } else if (err.response) {
          error.value = `Server Error: ${err.response.status} - ${err.response.data?.message || 'Unknown'}`;
        } else if (err.request) {
          error.value = 'ไม่สามารถเชื่อมต่อ Backend ได้ - กรุณาตรวจสอบว่า Backend ทำงานอยู่';
        } else {
          error.value = `Error: ${err.message}`;
        }
      } finally {
        loading.value = false;
      }
    };

    return {
      apiData,
      loading,
      error,
      apiUrl,
      fetchData
    };
  }
};
</script>

<style scoped>
.q-card {
  box-shadow: 0 3px 10px rgba(0,0,0,0.1);
}
</style>