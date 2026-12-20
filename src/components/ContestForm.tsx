'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  type ContestFormValues,
  contestSchema,
  listCategories,
  listLevels,
} from '@/schemas/photoContestSchema';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createSubmission } from '@/services/submissionService';

const inputClasses =
  'mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100';

const labelClasses =
  'block text-sm font-medium text-zinc-700 dark:text-zinc-300';

const errorClasses = 'mt-1 text-xs font-medium text-red-600 dark:text-red-400';

export function ContestForm() {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contestSchema),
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
      acceptsRules: false as unknown as true,
      acceptsTerms: false as unknown as true,
    },
  });

  const mutation = useMutation({
    mutationFn: createSubmission,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['submissions'] });
      reset();
    },
  });

  function onSubmit(data: ContestFormValues) {
    mutation.mutate(data);
  }

  const isBusy = isSubmitting || mutation.isPending;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >
      <div className="border-b border-zinc-200 pb-3 dark:border-zinc-800">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
          Submit your photo
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Share your best shot with the PhotoStore community.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            First name
          </label>
          <input
            id="name"
            {...register('name')}
            className={inputClasses}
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
            className={inputClasses}
            aria-invalid={!!errors.surname}
            aria-describedby={errors.surname ? 'surname-error' : undefined}
          />
          {errors.surname && (
            <p id="surname-error" role="alert" className={errorClasses}>
              {errors.surname.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label htmlFor="email" className={labelClasses}>
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className={inputClasses}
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
            className={inputClasses}
            aria-invalid={!!errors.age}
            aria-describedby={errors.age ? 'age-error' : undefined}
          />
          {errors.age && (
            <p id="age-error" role="alert" className={errorClasses}>
              {errors.age.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="level" className={labelClasses}>
            Level
          </label>
          <select
            id="level"
            {...register('level')}
            className={inputClasses}
            aria-invalid={!!errors.level}
            aria-describedby={errors.level ? 'level-error' : undefined}
          >
            {listLevels.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
          {errors.level && (
            <p id="level-error" role="alert" className={errorClasses}>
              {errors.level.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="category" className={labelClasses}>
            Category
          </label>
          <select
            id="category"
            {...register('category')}
            className={inputClasses}
            aria-invalid={!!errors.category}
            aria-describedby={errors.category ? 'category-error' : undefined}
          >
            {listCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p id="category-error" role="alert" className={errorClasses}>
              {errors.category.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="photoTitle" className={labelClasses}>
          Photo title
        </label>
        <input
          id="photoTitle"
          {...register('photoTitle')}
          className={inputClasses}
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
          placeholder="https://..."
          {...register('photoUrl')}
          className={inputClasses}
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
          className={inputClasses}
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

      <div className="space-y-2 pt-1">
        <div>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              {...register('acceptsRules')}
              className="size-4 rounded border-zinc-300 accent-brand dark:border-zinc-700"
              aria-invalid={!!errors.acceptsRules}
              aria-describedby={
                errors.acceptsRules ? 'acceptsRules-error' : undefined
              }
            />
            I own the copyright
          </label>
          {errors.acceptsRules && (
            <p id="acceptsRules-error" role="alert" className={errorClasses}>
              {errors.acceptsRules.message}
            </p>
          )}
        </div>

        <div>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              {...register('acceptsTerms')}
              className="size-4 rounded border-zinc-300 accent-brand dark:border-zinc-700"
              aria-invalid={!!errors.acceptsTerms}
              aria-describedby={
                errors.acceptsTerms ? 'acceptsTerms-error' : undefined
              }
            />
            I accept the terms
          </label>
          {errors.acceptsTerms && (
            <p id="acceptsTerms-error" role="alert" className={errorClasses}>
              {errors.acceptsTerms.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isBusy}
        className="w-full cursor-pointer rounded-lg bg-brand py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark active:scale-95 active:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isBusy ? 'Submitting...' : 'Submit entry'}
      </button>

      {mutation.isSuccess && (
        <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
          Entry submitted successfully!
        </p>
      )}
      {mutation.isError && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700 dark:bg-red-950/40 dark:text-red-300"
        >
          Failed to submit entry. Please try again.
        </p>
      )}
    </form>
  );
}