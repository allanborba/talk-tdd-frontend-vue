<template>
  <div class="hierarchical-table-container">
    <table class="hierarchical-table">
      <thead>
        <tr>
          <th>Código EAP</th>
          <th>Descrição</th>
          <th>Orçado</th>
          <th>Avanço físico</th>
          <th>Pago</th>
          <th>Tendência</th>
          <th>Desvio</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items"  :key="item.presentErp()" :class="presenter.itemCss(item)"  @click="presenter.toggleItem(item)">
          <td>{{ item.presentErp() }}</td>
          <td>{{ item.presentDescription() }}</td>
          <td>{{ item.presentBudget() }}</td>
          <td>{{ item.presentPhysicalProgress() }}</td>
          <td>{{ item.presentPaid() }}</td>
          <td>{{ item.presentTrend() }}</td>
          <td :style="{ color: item.getDeviationColor() }">{{ item.presentDeviation() }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import HierarchicalTablePresenter from '@/script/HierarchicalTablePresenter';
import Notifier from '@/script/Notifier';
import { complexHierarchicalItemsInputFixture } from '@/script/__tests__/fixtures';
import { shallowRef } from 'vue';

const notifier = new Notifier()
const presenter = new HierarchicalTablePresenter(complexHierarchicalItemsInputFixture, notifier)

const items = shallowRef(presenter.getItems())

notifier.subscribe(() => {
  items.value = presenter.getItems()
})

</script>

<style scoped>
.hierarchical-table-container {
  margin: 2rem 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.hierarchical-table {
  width: 100%;
  border-collapse: collapse;
  font-family: 'Inter', 'Roboto', sans-serif;
  background-color: white;
}

.hierarchical-table thead {
  background-color: #f8f9fa;
}

.hierarchical-table th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: #495057;
  border-bottom: 2px solid #e9ecef;
  text-transform: uppercase;
  font-size: 0.85rem;
  letter-spacing: 0.5px;
}

.hierarchical-table td {
  padding: 0.875rem 1rem;
  border-bottom: 1px solid #e9ecef;
  color: #676767;
  transition: background-color 0.2s ease;
}

.hierarchical-table tbody tr {
  cursor: pointer;
  transition: all 0.2s ease;
}

.hierarchical-table tbody tr:hover {
  background-color: #f1f3f5;
}

.hierarchical-table tbody tr.expandable {
  position: relative;
}

.hierarchical-table tbody tr.expandable:hover {
  background-color: rgba(13, 110, 253, 0.05);
}

.bold-row {
  font-weight: bold;
}
</style>