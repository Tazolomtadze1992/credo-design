import { IconButton, IconDisc, TextLink } from '@/system';

const SAMPLE = 'ამონაწერი.pdf';

/** A document to attach. The system's Upload slot has no file icon, second line, helper text or second file. */
export function FileUpload({ files, onChange }: { files: string[]; onChange: (files: string[]) => void }) {
  const add = () => onChange([...files, SAMPLE]);
  return (
    <div className="pt-files">
      {files.length === 0 ? (
        <button type="button" className="pt-file is-empty" onClick={add}>
          <IconDisc icon="document" />
          ფაილის ატვირთვა
        </button>
      ) : files.map((file, index) => (
        <div key={index} className="pt-file">
          <IconDisc icon="document" />
          <span className="pt-file__text">{file}<small>ფაილი ატვირთულია</small></span>
          <IconButton size="small" icon="delete" label={`${file}: წაშლა`} onClick={() => onChange(files.filter((_, position) => position !== index))} />
        </div>
      ))}
      <small className="pt-files__hint">შესაძლებელია PDF, JPG, PNG-ის ატვირთვა</small>
      {files.length > 0 ? <TextLink iconStart="add" onClick={add}>დამატებით ატვირთვა</TextLink> : null}
    </div>
  );
}
