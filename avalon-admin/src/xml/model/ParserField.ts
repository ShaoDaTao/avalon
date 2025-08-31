/**
 * @author lwlianghehe@gmail.com
 * @date 2024/12/16 20:00
 */

/**
 * 
 */
export interface ParserField extends Record<string, string | undefined> {
    name: string,
    widget?: string,
    readonly?: string,
    required?: string,
    help?: string,
    condition?: string,
    context?: string,
}