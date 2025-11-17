export type Filters = {
  q?: string;          // пошуковий запит по назві
  cat?: string;        // id категорії як рядок
  min?: number;        // мінімальна ціна
  max?: number;        // максимальна ціна
  page?: number;       // сторінка
  limit?: number;      // кількість на сторінку
  offset?: number;     // офсет (для API)
};
