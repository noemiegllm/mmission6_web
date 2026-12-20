'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  type ContestFormInput,
  type ContestFormValues,
  contestSchema,
  listCategories,
  listLevels,
} from '@/schemas/photoContestSchema';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createSubmission } from '@/services/submissionService';
import {ApiError} from '@/services/submissionService';

const fieldClasses =
  'mt-2 w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-amber-500 dark:border-zinc-800 dark:bg-[#0f1116] dark:text-zinc-100 dark:focus:border-amber-500';

const selectClasses = `${fieldClasses} appearance-none pr-10`;

const labelClasses =
  'block text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400';

const errorClasses =
  'mt-1.5 text-xs font-medium text-red-600 dark:text-red-400';

function SelectChevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="pointer-events-none absolute right-3 top-[calc(50%+4px)] size-4 -translate-y-1/2 text-zinc-400"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function ContestForm() {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContestFormInput>({
    resolver: zodResolver(contestSchema) as never,
    defaultValues: {
      name: '',
      surname: '',
      email: '',
      age: 18,
      level: listLevels[0],
      category: listCategories[0],
      photoTitle: '',
      photoUrl: '',
      description: '',
      acceptsRules: false,
      acceptsTerms: false,
    },
  });

  const mutation = useMutation({
    mutationFn: createSubmission,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['submissions'] });
      reset();
    },
  });

  function onSubmit(data: ContestFormInput) {
    mutation.mutate(data as ContestFormValues);
  }

  const isBusy = isSubmitting || mutation.isPending;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="relative space-y-5 rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm dark:border-zinc-800 dark:bg-[#14171d]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-4 h-3.5 w-3.5 border-r-2 border-t-2 border-amber-500/80"
      />

      <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
        Registration
      </h2>

      <div>
        <label htmlFor="name" className={labelClasses}>
          First name
        </label>
        <input
          id="name"
          {...register('name')}
          className={fieldClasses}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <p id="name-error" role="alert" className={errorClasses}>
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="surname" className={labelClasses}>
          Last name
        </label>
        <input
          id="surname"
          {...register('surname')}
          className={fieldClasses}
          aria-invalid={!!errors.surname}
          aria-describedby={errors.surname ? 'surname-error' : undefined}
        />
        {errors.surname && (
          <p id="surname-error" role="alert" className={errorClasses}>
            {errors.surname.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className={labelClasses}>
          Email
        </label>
        <input
          id="email"
          type="email"
          {...register('email')}
          className={fieldClasses}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p id="email-error" role="alert" className={errorClasses}>
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="age" className={labelClasses}>
          Age
        </label>
        <input
          id="age"
          type="number"
          {...register('age')}
          className={fieldClasses}
          aria-invalid={!!errors.age}
          aria-describedby={errors.age ? 'age-error' : undefined}
        />
        {errors.age && (
          <p id="age-error" role="alert" className={errorClasses}>
            {errors.age.message}
          </p>
        )}
      </div>

      <div className="relative">
        <label htmlFor="level" className={labelClasses}>
          Level
        </label>
        <select
          id="level"
          {...register('level')}
          className={selectClasses}
          aria-invalid={!!errors.level}
          aria-describedby={errors.level ? 'level-error' : undefined}
        >
          {listLevels.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </select>
        <SelectChevron />
        {errors.level && (
          <p id="level-error" role="alert" className={errorClasses}>
            {errors.level.message}
          </p>
        )}
      </div>

      <div className="relative">
        <label htmlFor="category" className={labelClasses}>
          Category
        </label>
        <select
          id="category"
          {...register('category')}
          className={selectClasses}
          aria-invalid={!!errors.category}
          aria-describedby={errors.category ? 'category-error' : undefined}
        >
          {listCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <SelectChevron />
        {errors.category && (
          <p id="category-error" role="alert" className={errorClasses}>
            {errors.category.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="photoTitle" className={labelClasses}>
          Photo title
        </label>
        <input
          id="photoTitle"
          {...register('photoTitle')}
          className={fieldClasses}
          aria-invalid={!!errors.photoTitle}
          aria-describedby={errors.photoTitle ? 'photoTitle-error' : undefined}
        />
        {errors.photoTitle && (
          <p id="photoTitle-error" role="alert" className={errorClasses}>
            {errors.photoTitle.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="photoUrl" className={labelClasses}>
          Photo URL
        </label>
        <input
          id="photoUrl"
          type="url"
          {...register('photoUrl')}
          className={fieldClasses}
          aria-invalid={!!errors.photoUrl}
          aria-describedby={errors.photoUrl ? 'photoUrl-error' : undefined}
        />
        {errors.photoUrl && (
          <p id="photoUrl-error" role="alert" className={errorClasses}>
            {errors.photoUrl.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="description" className={labelClasses}>
          Description
        </label>
        <textarea
          id="description"
          rows={3}
          {...register('description')}
          className={fieldClasses}
          aria-invalid={!!errors.description}
          aria-describedby={
            errors.description ? 'description-error' : undefined
          }
        />
        {errors.description && (
          <p id="description-error" role="alert" className={errorClasses}>
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="space-y-2.5 pt-1">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
          <input
            type="checkbox"
            {...register('acceptsRules')}
            className="size-4 rounded border-zinc-300 accent-amber-500 dark:border-zinc-700"
          />
          I own the copyright
        </label>
        {errors.acceptsRules && (
          <p role="alert" className={errorClasses}>
            {errors.acceptsRules.message}
          </p>
        )}

        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
          <input
            type="checkbox"
            {...register('acceptsTerms')}
            className="size-4 rounded border-zinc-300 accent-amber-500 dark:border-zinc-700"
          />
          I accept the terms
        </label>
        {errors.acceptsTerms && (
          <p role="alert" className={errorClasses}>
            {errors.acceptsTerms.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isBusy}
        className="w-full cursor-pointer rounded-xl bg-amber-500 py-3 text-sm font-bold text-zinc-950 transition hover:bg-amber-400 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isBusy ? 'Submitting...' : 'Submit entry'}
      </button>

      {mutation.isSuccess && (
        <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-400">
          Entry submitted successfully!
        </p>
      )}
      
      {mutation.error instanceof ApiError && mutation.error.issues && (
        <ul className="space-y-1 text-xs text-red-300">
          {Object.entries(mutation.error.issues).flatMap(([field, messages]) =>
            (messages ?? []).map((msg, i) => (
              <li key={`${field}-${i}`}>
                <strong>{field}</strong> : {msg}
              </li>
            ))
          )}
        </ul>
      )}
    </form>
  );
}